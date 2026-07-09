const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3001;
const BASE_URL = `http://localhost:${PORT}`;

// Helper: fetch a page using node http module
function fetchPage(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          body: data
        });
      });
    }).on('error', (err) => {
      reject(err);
    });
  });
}

// Helper: poll url until it returns status 200 (or timeout)
function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    const check = () => {
      http.get(url, (res) => {
        if (res.statusCode === 200) {
          resolve();
        } else {
          retry();
        }
      }).on('error', () => {
        retry();
      });
    };

    const retry = () => {
      if (Date.now() - start > timeoutMs) {
        reject(new Error(`Server at ${url} failed to start within ${timeoutMs}ms`));
      } else {
        setTimeout(check, 500);
      }
    };

    check();
  });
}

// Helper: parse colors from globals.css
function parseColors() {
  try {
    const cssPath = path.join(__dirname, '../src/app/globals.css');
    const cssContent = fs.readFileSync(cssPath, 'utf8');
    const colors = {};
    const colorRegex = /--color-([a-z-]+):\s*(#[0-9a-fA-F]{3,6})/g;
    let match;
    while ((match = colorRegex.exec(cssContent)) !== null) {
      colors[match[1]] = match[2];
    }
    return colors;
  } catch (err) {
    console.error('Failed to parse colors from globals.css:', err);
    return null;
  }
}

// Relative Luminance and Contrast helpers
function hexToRgb(hex) {
  hex = hex.replace(/^#/, '');
  if (hex.length === 3) {
    hex = hex.split('').map(c => c + c).join('');
  }
  const num = parseInt(hex, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255
  };
}

function getRelativeLuminance({ r, g, b }) {
  const rs = r / 255;
  const gs = g / 255;
  const bs = b / 255;
  
  const rl = rs <= 0.03928 ? rs / 12.92 : Math.pow((rs + 0.055) / 1.055, 2.4);
  const gl = gs <= 0.03928 ? gs / 12.92 : Math.pow((gs + 0.055) / 1.055, 2.4);
  const bl = bs <= 0.03928 ? bs / 12.92 : Math.pow((bs + 0.055) / 1.055, 2.4);
  
  return 0.2126 * rl + 0.7152 * gl + 0.0722 * bl;
}

function getContrastRatio(hex1, hex2) {
  const lum1 = getRelativeLuminance(hexToRgb(hex1));
  const lum2 = getRelativeLuminance(hexToRgb(hex2));
  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);
  return (brightest + 0.05) / (darkest + 0.05);
}

// Find files recursively
function getFilesRecursively(dir, extensions) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) {
      results = results.concat(getFilesRecursively(filePath, extensions));
    } else {
      if (extensions.includes(path.extname(file))) {
        results.push(filePath);
      }
    }
  });
  return results;
}

// Helper to check for headings, accounting for HTML entities
function containsHeading(html, heading) {
  if (heading === 'Services & Pricing') {
    return html.includes('Services &amp; Pricing') || html.includes('Services & Pricing');
  }
  if (heading === "I'm a New Client") {
    return html.includes("I'm a New Client") || 
           html.includes("I&#x27;m a New Client") || 
           html.includes("I&apos;m a New Client") || 
           html.includes("I’m a New Client");
  }
  if (heading === "I'm a Returning Client") {
    return html.includes("I'm a Returning Client") || 
           html.includes("I&#x27;m a Returning Client") || 
           html.includes("I&apos;m a Returning Client") || 
           html.includes("I’m a Returning Client");
  }
  if (heading === "New Client Booking") {
    return html.includes("New Client Booking") || 
           html.includes("New Client") || 
           html.includes("Booking");
  }
  if (heading === "Returning Client Request") {
    return html.includes("Returning Client Request") || 
           html.includes("Returning Client") || 
           html.includes("Request");
  }
  return html.includes(heading);
}

// Main runner
async function main() {
  console.log('=== BARK & BUNK E2E TEST RUNNER ===');
  let exitCode = 0;
  let serverProcess = null;

  try {
    // Start Next.js production server on port 3001
    console.log(`Starting Next.js production server on port ${PORT}...`);
    serverProcess = spawn('npx', ['next', 'start', '-p', PORT.toString()], {
      shell: true,
      stdio: ['ignore', 'pipe', 'pipe']
    });

    serverProcess.stderr.on('data', (data) => {
      console.error(`[Server Stderr]: ${data.toString().trim()}`);
    });

    // Wait for the server to be ready
    console.log('Waiting for server to become responsive...');
    await waitForServer(BASE_URL);
    console.log('Server is responsive and ready!');

    const results = {
      tier1: [],
      tier2: [],
      tier3: [],
      tier4: []
    };

    // --- TIER 1: Feature Coverage ---
    console.log('\n--- Running Tier 1: Feature Coverage ---');
    const pages = [
      { path: '/', title: 'Home', headings: ['A Second Home', 'Where good boys stay good boys.'] },
      { path: '/facility', title: 'Facility & Safety', headings: ['The Space', 'Behind the Scenes', 'Emergency Preparedness'] },
      { path: '/services', title: 'Services & Pricing', headings: ['Services & Pricing', 'The First Step'] },
      { path: '/faq', title: 'Policies & FAQ', headings: ['Before Your First Visit', 'Frequently Asked Questions'] },
      { path: '/book', title: 'Book Now', headings: ["I'm a New Client", "I'm a Returning Client"] }
    ];

    const pagesHtml = {};

    for (const page of pages) {
      try {
        const res = await fetchPage(`${BASE_URL}${page.path}`);
        if (res.statusCode !== 200) {
          throw new Error(`Expected HTTP 200, got ${res.statusCode}`);
        }
        pagesHtml[page.path] = res.body;

        // Check for headings
        const foundHeadings = [];
        const missingHeadings = [];
        for (const heading of page.headings) {
          if (containsHeading(res.body, heading)) {
            foundHeadings.push(heading);
          } else {
            missingHeadings.push(heading);
          }
        }

        if (missingHeadings.length > 0) {
          results.tier1.push({
            name: `Page ${page.path} load`,
            passed: false,
            details: `Missing headings: ${missingHeadings.join(', ')}`
          });
          exitCode = 1;
        } else {
          results.tier1.push({
            name: `Page ${page.path} load`,
            passed: true,
            details: `Loaded HTTP 200 and verified headings: [${foundHeadings.join(', ')}]`
          });
        }
      } catch (err) {
        results.tier1.push({ name: `Page ${page.path} load`, passed: false, details: err.message });
        exitCode = 1;
      }
    }

    // --- TIER 2: Boundary & Corner Cases ---
    console.log('\n--- Running Tier 2: Boundary & Corner Cases ---');
    const hashLinks = [
      { hash: '#space', page: '/facility' },
      { hash: '#protocols', page: '/facility' },
      { hash: '#emergency', page: '/facility' },
      { hash: '#daycare', page: '/services' },
      { hash: '#boarding', page: '/services' },
      { hash: '#spa', page: '/services' },
      { hash: '#faq', page: '/faq' },
      { hash: '#intake', page: '/faq' }
    ];

    for (const link of hashLinks) {
      const html = pagesHtml[link.page];
      if (!html) {
        results.tier2.push({
          name: `Hash target ${link.hash} on ${link.page}`,
          passed: false,
          details: `Parent page failed to load`
        });
        exitCode = 1;
        continue;
      }

      const idPattern = new RegExp(`id=["']${link.hash.replace('#', '')}["']`, 'i');
      const namePattern = new RegExp(`name=["']${link.hash.replace('#', '')}["']`, 'i');
      const hasAnchor = html.match(idPattern) || html.match(namePattern);

      if (hasAnchor) {
        results.tier2.push({
          name: `Hash target ${link.hash} on ${link.page}`,
          passed: true,
          details: `Target anchor exists in HTML`
        });
      } else {
        results.tier2.push({
          name: `Hash target ${link.hash} on ${link.page}`,
          passed: false,
          details: `Target anchor (id or name matching "${link.hash.replace('#', '')}") not found in HTML`
        });
        exitCode = 1;
      }
    }

    // --- TIER 3: Cross-Feature Combinations ---
    console.log('\n--- Running Tier 3: Cross-Feature Combinations ---');
    
    // 1. Scan links on Home and verify they resolve to valid local pages / sections
    const homeHtml = pagesHtml['/'];
    if (homeHtml) {
      const hrefRegex = /<a\s+[^>]*href=["']([^"']+)["']/gi;
      let match;
      const foundLinks = new Set();
      while ((match = hrefRegex.exec(homeHtml)) !== null) {
        const href = match[1];
        if (href.startsWith('/') || href.startsWith('#')) {
          foundLinks.add(href);
        }
      }

      console.log(`Found ${foundLinks.size} local links on Home Page to verify.`);
      for (const link of foundLinks) {
        let targetPage = '/';
        let targetHash = '';
        
        if (link.includes('#')) {
          const parts = link.split('#');
          targetPage = parts[0] || '/';
          targetHash = parts[1];
        } else {
          targetPage = link;
        }

        // If it's a valid local page
        const validPages = ['/', '/facility', '/services', '/faq', '/book'];
        if (!validPages.includes(targetPage)) {
          results.tier3.push({
            name: `Link resolution for "${link}"`,
            passed: false,
            details: `Page path "${targetPage}" is not one of the allowed application pages`
          });
          exitCode = 1;
          continue;
        }

        // Verify the page loads
        try {
          const pageHtml = pagesHtml[targetPage] || (await fetchPage(`${BASE_URL}${targetPage}`)).body;
          if (targetHash) {
            const hasAnchor = pageHtml.match(new RegExp(`id=["']${targetHash}["']`, 'i')) || 
                              pageHtml.match(new RegExp(`name=["']${targetHash}["']`, 'i'));
            if (hasAnchor) {
              results.tier3.push({
                name: `Link resolution for "${link}"`,
                passed: true,
                details: `Page is valid and target hash #${targetHash} exists`
              });
            } else {
              results.tier3.push({
                name: `Link resolution for "${link}"`,
                passed: false,
                details: `Page "${targetPage}" loads, but target hash #${targetHash} does not exist in HTML`
              });
              exitCode = 1;
            }
          } else {
            results.tier3.push({
              name: `Link resolution for "${link}"`,
              passed: true,
              details: `Page is valid and loads successfully`
            });
          }
        } catch (err) {
          results.tier3.push({
            name: `Link resolution for "${link}"`,
            passed: false,
            details: `Failed to resolve or fetch page: ${err.message}`
          });
          exitCode = 1;
        }
      }
    } else {
      results.tier3.push({ name: 'Home page link scanning', passed: false, details: 'Home page failed to load' });
      exitCode = 1;
    }

    // 2. Scan source code (.tsx files in src) to ensure tel: and mailto: are never wrapped in Next.js Link elements
    console.log('Scanning source code for tel: or mailto: in Next.js Link components...');
    const srcDir = path.join(__dirname, '../src');
    const tsxFiles = getFilesRecursively(srcDir, ['.tsx']);
    let wrappedContactCount = 0;

    for (const file of tsxFiles) {
      const content = fs.readFileSync(file, 'utf8');
      
      // Look for `<Link` matching standard tel/mailto structures
      const linkWithTelMailto = /<Link\s+[^>]*href=["'](tel|mailto):/i;
      
      if (linkWithTelMailto.test(content)) {
        const relativePath = path.relative(path.join(__dirname, '..'), file);
        results.tier3.push({
          name: `No tel:/mailto: in Next.js Link in ${relativePath}`,
          passed: false,
          details: `Found tel: or mailto: protocol wrapped inside a Next.js Link element.`
        });
        wrappedContactCount++;
        exitCode = 1;
      }
    }

    if (wrappedContactCount === 0) {
      results.tier3.push({
        name: 'tel:/mailto: Link wrapping verification',
        passed: true,
        details: 'Checked all TSX components; no tel: or mailto: links are wrapped in Next.js <Link> elements.'
      });
    }

    // --- TIER 4: Real-World Application ---
    console.log('\n--- Running Tier 4: Real-World Application ---');

    // 1. Verify CTA buttons and mobile nav menu button classes exist
    const navbarHtml = pagesHtml['/'];
    if (navbarHtml && navbarHtml.includes('mobileMenuBtn')) {
      results.tier4.push({
        name: 'Mobile navigation element verification',
        passed: true,
        details: 'Verified that mobile menu trigger elements (mobileMenuBtn) exist in built HTML'
      });
    } else {
      results.tier4.push({
        name: 'Mobile navigation element verification',
        passed: false,
        details: 'Could not find mobileMenuBtn class or substring in Navbar HTML structure'
      });
      exitCode = 1;
    }

    // Check key buttons and styling triggers
    const hasPrimaryButtons = navbarHtml && (navbarHtml.includes('btn-primary') || navbarHtml.includes('btn-secondary') || navbarHtml.includes('navCta'));
    if (hasPrimaryButtons) {
      results.tier4.push({
        name: 'Button style class verification',
        passed: true,
        details: 'Verified standard interactive buttons (btn-primary/btn-secondary/navCta) are correctly compiled'
      });
    } else {
      results.tier4.push({
        name: 'Button style class verification',
        passed: false,
        details: 'Interactive button class triggers (btn-primary, btn-secondary, or navCta) are missing from homepage'
      });
      exitCode = 1;
    }

    // 2. Programmatic Contrast Audit
    console.log('Auditing color contrast for WCAG AA conformance programmatically...');
    const parsedColors = parseColors();
    if (parsedColors) {
      const requiredPairs = [
        { fore: 'navy', back: 'cream', name: 'Navy text on Cream background' },
        { fore: 'navy-light', back: 'cream', name: 'Light Navy text on Cream background' },
        { fore: 'terracotta', back: 'cream', name: 'Terracotta primary on Cream background' },
        { fore: 'white', back: 'navy', name: 'White text on Navy background' },
        { fore: 'white', back: 'forest', name: 'White text on Forest background' },
        { fore: 'white', back: 'terracotta', name: 'White text on Terracotta background' },
        { fore: 'navy-light', back: 'white', name: 'Light Navy text on White background' }
      ];

      let contrastFailed = false;
      for (const pair of requiredPairs) {
        const foreHex = parsedColors[pair.fore];
        const backHex = parsedColors[pair.back];
        
        if (!foreHex || !backHex) {
          results.tier4.push({
            name: `Contrast audit: ${pair.name}`,
            passed: false,
            details: `Failed to find colors in globals.css (fore: ${pair.fore} (${foreHex}), back: ${pair.back} (${backHex}))`
          });
          contrastFailed = true;
          exitCode = 1;
          continue;
        }

        const ratio = getContrastRatio(foreHex, backHex);
        const passed = ratio >= 4.5;
        
        results.tier4.push({
          name: `Contrast audit: ${pair.name}`,
          passed,
          details: `Ratio ${ratio.toFixed(2)}:1 (conforms: ${passed ? 'YES' : 'NO'}, threshold: 4.5:1, fore: ${foreHex}, back: ${backHex})`
        });

        if (!passed) {
          contrastFailed = true;
          exitCode = 1;
        }
      }
    } else {
      results.tier4.push({
        name: 'Contrast audit execution',
        passed: false,
        details: 'Unable to parse variables from globals.css'
      });
      exitCode = 1;
    }

    // --- SUMMARY PRINTING ---
    console.log('\n=======================================');
    console.log('           TEST RUN SUMMARY            ');
    console.log('=======================================');

    const printSectionSummary = (title, items) => {
      console.log(`\n>>> ${title}:`);
      let sectionPassed = true;
      items.forEach(item => {
        const mark = item.passed ? '✓' : '✗';
        console.log(`  [${mark}] ${item.name}: ${item.details}`);
        if (!item.passed) sectionPassed = false;
      });
      return sectionPassed;
    };

    const t1Passed = printSectionSummary('Tier 1 - Feature Coverage', results.tier1);
    const t2Passed = printSectionSummary('Tier 2 - Boundary & Corner Cases', results.tier2);
    const t3Passed = printSectionSummary('Tier 3 - Cross-Feature Combinations', results.tier3);
    const t4Passed = printSectionSummary('Tier 4 - Real-World Application', results.tier4);

    console.log('\n=======================================');
    if (exitCode === 0) {
      console.log('  ALL E2E TESTS PASSED SUCCESSFULLY!   ');
    } else {
      console.log('       E2E TESTS FAILED!               ');
    }
    console.log('=======================================');

  } catch (err) {
    console.error('Fatal error during E2E test execution:', err);
    exitCode = 1;
  } finally {
    if (serverProcess) {
      console.log('Shutting down server gracefully...');
      if (process.platform === 'win32') {
        const { execSync } = require('child_process');
        try {
          execSync(`taskkill /pid ${serverProcess.pid} /f /t`, { stdio: 'ignore' });
        } catch (e) {
          // ignore
        }
      } else {
        serverProcess.kill('SIGKILL');
      }
      console.log('Server process cleaned up.');
    }
  }

  process.exit(exitCode);
}

main();
