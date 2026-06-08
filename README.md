# License Generator

A desktop application built with [Electron](https://www.electronjs.org/) that bundles a local PHP environment to serve the License Generator tool.

## Architecture

This project packages a PHP web application into a standalone desktop application. It works by:
1. Bundling a portable PHP runtime (`php-runtime/php.exe`).
2. Spawning the PHP built-in web server (`php -S`) to serve the contents of the `php/` directory on `localhost:8002`.
3. Opening an Electron `BrowserWindow` to display the PHP web application to the user.

## Prerequisites

- [Node.js](https://nodejs.org/) (which includes npm)

## Installation

1. Install the Node.js dependencies:
   ```bash
   npm install
   ```

## Running the Application

To start the application:

```bash
npm start
```

This will automatically start the PHP server and open the Electron window. When the window is closed, the PHP server process will be automatically terminated.

## Project Structure

- `main.js`: The main Electron script that manages the application lifecycle, starts the PHP server, and creates the browser window.
- `package.json`: Contains npm scripts and project dependencies (Electron).
- `php/`: The directory containing the actual PHP application source code. The PHP server sets this as its document root.
- `php-runtime/`: Contains the standalone PHP executable (`php.exe`) required to run the local server on Windows without needing PHP installed globally on the host machine.

## Usage

Before generating a license, ensure you have set up the required encryption key. The application expects a `.env` file in the `php/` directory with a `SOURCE_ENCRYPTION_KEY` variable (a 64-character hex string representing a 32-byte key).

1. **Launch the application** using `npm start`.
2. **Provide a Device Fingerprint**:
   - Click **Auto-Fetch Fingerprint** to automatically retrieve your current machine's fingerprint.
   - Alternatively, upload an encrypted `.enc` or `.txt` fingerprint file from the target machine to decrypt and load it.
   - Or, manually paste a valid fingerprint JSON into the text area.
3. **Generate License**: Click the **Generate License** button. 
4. **Retrieve your License**:
   - The application will generate a secure `license.key` file.
   - You can download the `.key` file directly, copy the encrypted string to your clipboard, or scan the provided QR code.

## Author

**Rey Mark Tapar** - [https://reymarktapar.vercel.app](https://reymarktapar.vercel.app)

## License

This project is licensed under the [MIT License](LICENSE).
