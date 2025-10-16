# Running the Anime Project

## Overview
This document explains how to run the anime website project locally using the provided configuration files.

## Prerequisites
- Node.js (version 12 or higher)
- Visual Studio Code (recommended)

## Running the Project

### Method 1: Using Visual Studio Code (Recommended)

1. **Open the project in Visual Studio Code**
   - Open VS Code
   - Open the folder `e:\CONGDIEN`

2. **Start the development server**
   - Press `Ctrl+Shift+P` to open the command palette
   - Type "Debug: Select and Start Debugging" and press Enter
   - Select "Launch Server and Chrome" configuration
   - The server will start automatically and Chrome will open

3. **Alternative: Run from Debug Panel**
   - Go to the Debug panel (Ctrl+Shift+D)
   - Select "Launch Server and Chrome" from the dropdown
   - Click the green "Start Debugging" button (F5)

### Method 2: Using Terminal/Command Line

1. **Navigate to the project directory**
   ```
   cd e:\CONGDIEN
   ```

2. **Start the server**
   ```
   node server.js
   ```

3. **Open your browser**
   - Navigate to `http://localhost:8080`

### Method 3: Using Python (if available)

If you have Python installed, you can use Python's built-in HTTP server:

1. **Navigate to the project directory**
   ```
   cd e:\CONGDIEN\anime-main
   ```

2. **Start the server**
   - For Python 3:
     ```
     python -m http.server 8080
     ```
   - For Python 2:
     ```
     python -m SimpleHTTPServer 8080
     ```

3. **Open your browser**
   - Navigate to `http://localhost:8080`

## Configuration Files

### launch.json
The `.vscode/launch.json` file contains debugging configurations:
- **Launch Local Server**: Starts the Node.js server
- **Launch Chrome against localhost**: Opens Chrome and navigates to the local server
- **Launch Server and Chrome**: Compound configuration that starts both the server and browser

### tasks.json
The `.vscode/tasks.json` file defines background tasks:
- **start-server**: Starts the Node.js server in the background
- **stop-server**: Stops the Node.js server processes

### server.js
The `server.js` file is a simple Node.js HTTP server that:
- Serves files from the `anime-main` directory
- Handles 404 errors with a custom page
- Supports common file types (HTML, CSS, JS, images, etc.)

## Project Structure
```
e:\CONGDIEN\
├── .vscode\
│   ├── launch.json
│   └── tasks.json
├── anime-main\
│   ├── index.html
│   ├── welcome.html
│   ├── login.html
│   ├── signup.html
│   ├── profile.html
│   ├── admin\
│   ├── css\
│   ├── js\
│   ├── img\
│   └── ... (other files and directories)
├── server.js
└── RUNNING_PROJECT_README.md
```

## Troubleshooting

### Port Already in Use
If you get an error that port 8080 is already in use:
1. Change the PORT variable in `server.js` to a different number (e.g., 3000)
2. Update the URL in `launch.json` to match the new port

### Server Not Starting
If the server doesn't start:
1. Check that Node.js is installed by running `node --version`
2. Ensure you're in the correct directory (`e:\CONGDIEN`)
3. Check the terminal output for error messages

### Chrome Not Opening
If Chrome doesn't open automatically:
1. Make sure Chrome is installed
2. Try manually navigating to `http://localhost:8080` in your browser
3. Check that no firewall is blocking the connection

### File Not Found Errors
If you see 404 errors:
1. Verify that you're accessing files from the `anime-main` directory
2. Check that file paths in HTML files are correct
3. Ensure all required files are present in the directory

## Stopping the Server
- If running from VS Code: Stop the debugging session (Shift+F5)
- If running from terminal: Press `Ctrl+C`
- If using Python server: Press `Ctrl+C`

## Customization

### Changing the Port
To use a different port:
1. Edit `server.js` and change the PORT variable
2. Update the URL in `.vscode/launch.json`

### Adding New File Types
To support additional file types:
1. Add the file extension and MIME type to the MIME_TYPES object in `server.js`

### Modifying the 404 Page
To customize the 404 error page:
1. Edit `anime-main/404.html`

## Security Notes
- This server is intended for development purposes only
- Do not use this server in production environments
- The server serves files from the local filesystem without authentication

# How to Run the Anime Website Project

## Prerequisites
- Node.js must be installed on your system

## Running the Project

### Option 1: Using VS Code Debugger (Recommended)
1. Open the project in VS Code
2. Press `F5` or go to Run and Debug panel and select "Launch Server and Chrome"
3. This will automatically start the server and open Chrome browser pointing to http://localhost:8080

### Option 2: Manual Start
1. Open a terminal in the project root directory
2. Run the command:
   ```
   node server.js
   ```
3. Open your browser and navigate to http://localhost:8080

## Stopping the Server
- If running through VS Code debugger: Stop the debugging session
- If running manually: Press `Ctrl+C` in the terminal

## Troubleshooting

### Port Already in Use
If you see an error like "Port 8080 is already in use":
1. Make sure no other instances of the server are running
2. Run this command to kill all Node.js processes:
   ```
   taskkill /F /IM node.exe
   ```
3. Try starting the server again

### Launch.json Issues
If you encounter issues with the launch configuration:
1. Ensure all files are in their correct locations
2. Check that server.js exists in the project root
3. Verify that the tasks.json file is properly configured

## Project Structure
- `server.js`: The main server file that serves the website
- `.vscode/launch.json`: VS Code debug configurations
- `.vscode/tasks.json`: Background tasks for starting/stopping the server
- `anime-main/`: Main website files
