import express, { Request, Response } from 'express';
import { readFile } from 'fs/promises';
import path from 'path';

interface UserRecord {
  id: string;
  email: string;
  firstname: string;
  lastname: string;
  password: string;
  birthDate: string;
}

const app = express();
const port = Number(process.env.PORT) || 3000;

const usersDbPath = path.resolve(process.cwd(), 'src', 'data', 'users.json');

const isUserRecord = (value: unknown): value is UserRecord => {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.id === 'string' &&
    typeof candidate.email === 'string' &&
    typeof candidate.firstname === 'string' &&
    typeof candidate.lastname === 'string' &&
    typeof candidate.password === 'string' &&
    typeof candidate.birthDate === 'string'
  );
};

const readUsers = async (): Promise<UserRecord[]> => {
  const raw = await readFile(usersDbPath, 'utf-8');
  const parsed: unknown = JSON.parse(raw);

  if (!Array.isArray(parsed)) {
    throw new Error('Invalid users database format: expected an array');
  }

  if (!parsed.every(isUserRecord)) {
    throw new Error('Invalid users database format: invalid user record');
  }

  return parsed;
};

app.get('/api/users/:id', async (req: Request, res: Response) => {
  try {
    const requestedId = req.params.id;

    if (typeof requestedId !== 'string') {
      return res.status(400).json({
        error: 'Bad request',
        message: 'Id parameter is required',
      });
    }

    const users = await readUsers();
    const user = users.find((item) => item.id === requestedId);

    if (!user) {
      return res.status(404).json({
        error: 'User not found',
        message: `No user found for id: ${requestedId}`,
      });
    }

    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json({
      error: 'Internal server error',
      message:
        error instanceof Error
          ? error.message
          : 'Unexpected error while reading users data',
    });
  }
});

export { app };

if (require.main === module) {
  app.listen(port, () => {
    console.log(`API running on http://localhost:${port}`);
  });
}
