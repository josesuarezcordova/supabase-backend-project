# Supabase Backend Project

## Overview
This project is a backend application built using Supabase, providing a robust and scalable solution for managing data and serverless functions.

## **Setup Instructions**

### **1. Prerequisites**
- Supabase CLI installed ([Installation Guide](https://supabase.com/docs/guides/cli)).
- Deno runtime installed ([Installation Guide](https://deno.land/manual/getting_started/installation)).
- A Supabase project with:
  - A **Storage bucket** (e.g., `user-files`).
  - A **files** table with the following schema:
    ```sql
    CREATE TABLE files (
      id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
      path TEXT NOT NULL,
      owner_id UUID NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE,
      created_at TIMESTAMP DEFAULT NOW()
    );
    ```

### **2. Clone the Project**
```bash
git clone <repository-url>
cd supabase-backend-project/supabase/functions/getSignedUrl

## Project Structure
```
supabase-backend-project
├── src
│   ├── database
│   │   ├── schema.sql         # SQL schema definitions for the database
│   │   └── seed.sql           # SQL commands to populate the database with initial data
│   ├── functions
│   │   └── example-function.ts # Supabase Edge Function for specific logic
│   ├── utils
│   │   └── index.ts           # Utility functions for common tasks
│   └── types
│       └── index.ts           # TypeScript interfaces and types for data structure
├── supabase
│   ├── config.json            # Configuration settings for the Supabase project
│   └── migrations
│       └── initial_migration.sql # SQL commands for the initial database migration
├── package.json                # npm configuration file
├── tsconfig.json               # TypeScript configuration file
└── README.md                   # Project documentation
```

## Getting Started

### Prerequisites
- Node.js (version X.X.X)
- npm (version X.X.X)
- Supabase account

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   cd supabase-backend-project
   ```

2. Install dependencies:
   ```
   npm install
   ```

### Configuration
- Update the `supabase/config.json` file with your Supabase project details, including API keys and project URLs.

### Database Setup
- Run the SQL commands in `src/database/schema.sql` to set up the database schema.
- Use `src/database/seed.sql` to populate the database with initial data.

### Running the Project
- Start the development server:
   ```
   npm run dev
   ```

### Functions
- The project includes an example Supabase Edge Function located in `src/functions/example-function.ts`. You can modify this function to implement your specific logic.

### Utilities
- Common utility functions can be found in `src/utils/index.ts`.

### Types
- TypeScript interfaces and types are defined in `src/types/index.ts` to ensure type safety throughout the project.

## License
This project is licensed under the MIT License.

