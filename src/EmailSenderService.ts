import { User } from './User';

export interface EmailSenderService {
  sendEmail(user: User, message: string): void;
}
