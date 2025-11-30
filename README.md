# 🧩 Sudoku Angular Application

A Sudoku game built with Angular, featuring state management, validation, and comprehensive testing.

## 🚀 Features

### Core Functionality
- **Game Generation** - Generate Sudoku boards with different difficulty levels (Easy, Medium, Hard, Random)
- **Interactive Gameplay** - Click to select cells and enter numbers (1-9)
- **Board Validation** - Validate your solution in real-time
- **Auto-Solve** - Automatically solve the entire puzzle
- **Difficulty Selection** - Choose from multiple difficulty levels

### Technical Excellence
- **State Management** - NgRx for predictable state management
- **Comprehensive Testing** - Unit tests with Jasmine/Karma
- **Responsive Design** - Works seamlessly on desktop and mobile
- **Production Ready** - Error handling, loading states, and optimized performance
- **Type Safety** - Full TypeScript implementation

## 🛠 Tech Stack

- **Framework**: Angular 21
- **State Management**: NgRx
- **Testing**: Jasmine, Karma, TestBed
- **Styling**: SCSS
- **HTTP Client**: Angular HttpClient
- **Type Safety**: TypeScript

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/petrovmitko/sudoku.git
cd sudoku

npm install

ng serve

ng test

ng build

```

## How to Play 

Start Game: The application loads with a random Sudoku board

Select Difficulty: Choose from Easy, Medium, or Hard difficulty levels

Play:

-   Click on an empty cell to select it
-   Press number keys (1-9) or click number buttons to fill the cell
-   Pre-filled numbers cannot be modified

Validate: Click "Validate" to check if your solution is correct

Solve: Click "Solve" to automatically complete the puzzle

