# Tic-Tac-Toe Project - C++ and Web Integration

## Live Demo
 https://rickdey0423.github.io/CodSoft-tic_tac_toe/


 

## Files Overview

1. **main.c++** - Console version of Tic-Tac-Toe (C++)
2. **index.html** - Web interface for Tic-Tac-Toe
3. **script.js** - Game logic for web version (JavaScript)
4. **server.js** - Node.js server to connect C++ and web frontend

## How It Works

### Option 1: Run C++ Game (Command Line)
```bash
# First, compile the C++ file
g++ -o main.exe main.c++

# Then run it
main.exe
```

### Option 2: Run Web Game (Browser)
```bash
# Make sure Node.js is installed
# Install dependencies (none needed for basic version)

# Start the server
node server.js

# Open browser to http://localhost:3000
```

## Project Structure
```
CodeSoft/
├── main.c++          (C++ game logic)
├── index.html        (Web interface)
├── script.js         (Web game logic)
├── server.js         (Node.js server)
└── README.md         (This file)
```

## How to Use

### C++ Version (Terminal Game)
1. Open terminal
2. Navigate to CodeSoft folder
3. Compile: `g++ -o main.exe main.c++`
4. Run: `main.exe`
5. Enter numbers 1-9 to make moves

### Web Version (Browser Game)
1. Open terminal in CodeSoft folder
2. Run: `node server.js`
3. Open browser to `http://localhost:3000`
4. Click on squares to make moves
5. Refresh or click Reset to play again

Both versions have the same Tic-Tac-Toe rules!
