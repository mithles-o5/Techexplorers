# Student Registration System

A complete student registration system with intentionally hidden flaws for testing and educational purposes.

## Project Structure

```
project/
├── src/                  # React frontend
│   ├── App.tsx          # Main registration form component
│   ├── index.css        # Custom styles
│   └── main.tsx         # React entry point
├── server/              # Node.js backend
│   ├── server.js        # Express server with API endpoints
│   └── package.json     # Server dependencies
├── ans.txt             # Complete list of flaws and fixes
└── README.md           # This file
```

## Setup Instructions

### 1. Install Frontend Dependencies
```bash
npm install
```

### 2. Install Backend Dependencies
```bash
cd server
npm install
cd ..
```

### 3. Run the Backend Server
```bash
cd server
npm start
```
The server will run on http://localhost:3001

### 4. Run the Frontend (in a new terminal)
```bash
npm run dev
```
The frontend will run on http://localhost:5173

## Features

- Student registration form with Name, Age, Email, and Score fields
- Beautiful gradient design with smooth animations
- Real-time form submission
- Success/error message display
- Data persistence using SQLite3 database

## System Architecture

### Phase 1: Registration Page
- Contains 10 intentional security flaws
- Must successfully navigate/fix all 10 flaws to proceed to Phase 2

### Phase 2: Home Page (Dashboard)
- Only accessible after successful registration
- Contains 10 NEW security flaws
- Displays all registered students with search, sort, and delete functionality

## Intentional Flaws

### Phase 1: Registration (10 Flaws)

1. **Input Validation Issues** (4 flaws)
   - Empty name accepted
   - Invalid email format accepted
   - Non-numeric age values accepted
   - Score values outside 0-100 range accepted

2. **Logic & Boundary Errors** (3 flaws)
   - Age exactly 18 handled incorrectly
   - Score at cutoff (50, 60) behaves incorrectly
   - Partial invalid data still submits

3. **User Experience Problems** (2 flaws)
   - Generic/misleading error messages
   - Success message shown in invalid cases

4. **Stability Issues** (1 flaw)
   - Multiple rapid submissions cause inconsistent behavior

### Phase 2: Home Page (10 Flaws)

1. **Security Vulnerabilities** (3 flaws)
   - SQL Injection via search parameter
   - Missing authorization check on delete
   - No CSRF token protection

2. **Data Protection** (2 flaws)
   - Information disclosure via error messages
   - Sensitive data not filtered in responses

3. **Race Conditions** (1 flaw)
   - Race condition on delete operations

4. **Performance/Input Issues** (2 flaws)
   - Client-side pagination only (no server-side limiting)
   - Input validation not enforced on page number

5. **API Security** (2 flaws)
   - Improper sorting logic (invalid field sorting)
   - No rate limiting on API calls

### Finding the Flaws - Phase 1

To discover the flaws, test the registration with:
- Empty inputs
- Invalid email formats (abc, test@, @mail.com)
- Non-numeric values for age
- Boundary values (exactly 18, exactly 50/60, exactly 0/100)
- Values outside expected ranges
- Rapid multiple submissions

### Finding the Flaws - Phase 2

Once registered, test the home page with:
- Search queries with special characters
- Invalid sort parameters
- Delete button spam/rapid clicking
- Page input with invalid numbers
- Large pagination attempts

## Answer Key

All flaws, their locations, and fixes are documented in:
**ans.txt** (located in project root)

File path: `/tmp/cc-agent/63277832/project/ans.txt`

## Testing the System

1. Try submitting with empty fields
2. Test with invalid emails like "abc", "test@", "@mail.com"
3. Enter non-numeric values for age and score
4. Test boundary values: age=18, score=50, score=60
5. Test out-of-range values: age=-5, score=150
6. Click submit button rapidly multiple times
7. Mix valid and invalid data

## Technologies Used

- **Frontend**: React, JavaScript, Custom CSS
- **Backend**: Node.js, Express
- **Database**: Supabase (PostgreSQL)
- **Icons**: Lucide React

## Notes

- No TypeScript used (as requested)
- No Tailwind CSS (custom CSS only)
- All flaws are subtle and realistic
- System appears functional at first glance
- Issues only appear with edge case testing
"# Techexplorers" 
