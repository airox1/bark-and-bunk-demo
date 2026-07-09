# E2E Test Suite Infrastructure (TEST_INFRA.md)

This document describes the offline-compliant, dependency-free test runner and automation system designed for Bark & Bunk.

## Design Goals

1. **Zero External Dependencies**: Avoids bulky, network-dependent packages like Playwright or Cypress, ensuring the test suite remains 100% executable in restricted or offline environments.
2. **Process Isolation**: Spawns the production Next.js server in a background process, executes HTTP-based validation, collects results, and terminates the server cleanly.
3. **Cross-Platform Compatibility**: Uses shell commands compatible with both Windows (PowerShell/CMD using `taskkill` for process tree cleanup) and Unix/Linux systems.

## Infrastructure Architecture

### 1. Server Lifecycle Management
The script (`scripts/test-e2e.js`) automates server launch and teardown:
* **Spawn**: Uses Node.js `child_process.spawn` to trigger `npx next start -p 3001` (port 3001 is used to prevent port conflicts with any dev servers running on port 3000).
* **Polling Loop**: Periodically hits `http://localhost:3001/` until it receives an HTTP 200 response, signaling the Next.js server is ready.
* **Teardown**: On script completion (or in the event of an unhandled error), the server process is gracefully terminated using process tree signals. On Windows, this is handled via `taskkill /pid <PID> /f /t`.

### 2. Validation Engine
* **HTTP Requests**: Uses the native Node.js `http` module to fetch HTML pages directly, bypassing browser rendering overhead for rapid feedback.
* **HTML Parsing**: Uses regular expressions to scan HTML responses for:
  * Headers and content validity (HTTP 200).
  * Unique section identifiers (`id="..."` or `name="..."`).
  * Links matching specific navigational structures (`<a href="...">`).
* **Source Code Static Analysis**: Traverses `src/` to check that `tel:` or `mailto:` protocols are not wrapped in Next.js `<Link>` components, preventing hydration or routing errors.
* **Luminance and Contrast Calculator**:
  * Extracts hex codes from `:root` variables in `src/app/globals.css`.
  * Converts hex colors to RGB.
  * Calculates relative luminance using the WCAG formula:
    $$L = 0.2126 \times R_L + 0.7152 \times G_L + 0.0722 \times B_L$$
  * Asserts contrast ratios ($$(L_{light} + 0.05) / (L_{dark} + 0.05)$$) against the WCAG AA threshold of **4.5:1**.

## Invoking the Tests

### Prerequisites
Make sure you have built the application at least once before running the E2E tests:
```bash
npm run build
```

### Execution
Run the full test suite using the package manager shortcut:
```bash
npm run test:e2e
```

Or invoke the script directly:
```bash
node scripts/test-e2e.js
```

### Output Interpretation
Upon running, the script outputs real-time results for each tier:
* `✓` indicates a passing test check.
* `✗` indicates a failure check.
* A final summary displays the status of each tier and exits with code `0` (success) or `1` (failure).
