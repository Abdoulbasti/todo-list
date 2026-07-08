// import { User } from '../User';
// import {describe, expect, it, jest, test} from '@jest/globals';

// describe('User.isValid()', () => {
//   describe('email validation', () => {
//     it('should be valid with a properly formatted email', () => {
//       const user = new User(
//         '1',
//         'test@example.com',
//         'John',
//         'Doe',
//         'Password123',
//         new Date('2000-01-01')
//       );
//       expect(user.isValid()).toBe(true);
//     });

//     it('should be invalid with missing @', () => {
//       const user = new User(
//         '1',
//         'testexample.com',
//         'John',
//         'Doe',
//         'Password123',
//         new Date('2000-01-01')
//       );
//       expect(user.isValid()).toBe(false);
//     });

//     it('should be invalid with missing domain extension', () => {
//       const user = new User(
//         '1',
//         'test@domain',
//         'John',
//         'Doe',
//         'Password123',
//         new Date('2000-01-01')
//       );
//       expect(user.isValid()).toBe(false);
//     });

//     it('should be invalid with spaces in email', () => {
//       const user = new User(
//         '1',
//         'test @example.com',
//         'John',
//         'Doe',
//         'Password123',
//         new Date('2000-01-01')
//       );
//       expect(user.isValid()).toBe(false);
//     });

//     it('should be invalid with @ but no local part', () => {
//       const user = new User(
//         '1',
//         '@example.com',
//         'John',
//         'Doe',
//         'Password123',
//         new Date('2000-01-01')
//       );
//       expect(user.isValid()).toBe(false);
//     });
//   });

//   describe('name validation', () => {
//     it('should be valid with both firstname and lastname', () => {
//       const user = new User(
//         '1',
//         'test@example.com',
//         'John',
//         'Doe',
//         'Password123',
//         new Date('2000-01-01')
//       );
//       expect(user.isValid()).toBe(true);
//     });

//     it('should be invalid with empty firstname', () => {
//       const user = new User(
//         '1',
//         'test@example.com',
//         '',
//         'Doe',
//         'Password123',
//         new Date('2000-01-01')
//       );
//       expect(user.isValid()).toBe(false);
//     });

//     it('should be invalid with empty lastname', () => {
//       const user = new User(
//         '1',
//         'test@example.com',
//         'John',
//         '',
//         'Password123',
//         new Date('2000-01-01')
//       );
//       expect(user.isValid()).toBe(false);
//     });

//     it('should be invalid with both firstname and lastname empty', () => {
//       const user = new User(
//         '1',
//         'test@example.com',
//         '',
//         '',
//         'Password123',
//         new Date('2000-01-01')
//       );
//       expect(user.isValid()).toBe(false);
//     });
//   });

//   describe('password validation', () => {
//     it('should be valid with proper password', () => {
//       const user = new User(
//         '1',
//         'test@example.com',
//         'John',
//         'Doe',
//         'Password123',
//         new Date('2000-01-01')
//       );
//       expect(user.isValid()).toBe(true);
//     });

//     it('should be invalid with less than 8 characters', () => {
//       const user = new User(
//         '1',
//         'test@example.com',
//         'John',
//         'Doe',
//         'Pass12',
//         new Date('2000-01-01')
//       );
//       expect(user.isValid()).toBe(false);
//     });

//     it('should be invalid with more than 40 characters', () => {
//       const user = new User(
//         '1',
//         'test@example.com',
//         'John',
//         'Doe',
//         'Password123Password123Password123Password123',
//         new Date('2000-01-01')
//       );
//       expect(user.isValid()).toBe(false);
//     });

//     it('should be invalid without lowercase letter', () => {
//       const user = new User(
//         '1',
//         'test@example.com',
//         'John',
//         'Doe',
//         'PASSWORD123',
//         new Date('2000-01-01')
//       );
//       expect(user.isValid()).toBe(false);
//     });

//     it('should be invalid without uppercase letter', () => {
//       const user = new User(
//         '1',
//         'test@example.com',
//         'John',
//         'Doe',
//         'password123',
//         new Date('2000-01-01')
//       );
//       expect(user.isValid()).toBe(false);
//     });

//     it('should be invalid without digit', () => {
//       const user = new User(
//         '1',
//         'test@example.com',
//         'John',
//         'Doe',
//         'PasswordABC',
//         new Date('2000-01-01')
//       );
//       expect(user.isValid()).toBe(false);
//     });

//     it('should be valid at 8 characters minimum', () => {
//       const user = new User(
//         '1',
//         'test@example.com',
//         'John',
//         'Doe',
//         'Pass123a',
//         new Date('2000-01-01')
//       );
//       expect(user.isValid()).toBe(true);
//     });

//     it('should be valid at 40 characters maximum', () => {
//       const user = new User(
//         '1',
//         'test@example.com',
//         'John',
//         'Doe',
//         'Pass123aPass123aPass123aPass123aPass123',
//         new Date('2000-01-01')
//       );
//       expect(user.isValid()).toBe(true);
//     });
//   });

//   describe('age validation', () => {
//     it('should be valid at age 13', () => {
//       const thirteenYearsAgo = new Date();
//       thirteenYearsAgo.setFullYear(thirteenYearsAgo.getFullYear() - 13);
//       const user = new User(
//         '1',
//         'test@example.com',
//         'John',
//         'Doe',
//         'Password123',
//         thirteenYearsAgo
//       );
//       expect(user.isValid()).toBe(true);
//     });

//     it('should be invalid below age 13', () => {
//       const twelveYearsAgo = new Date();
//       twelveYearsAgo.setFullYear(twelveYearsAgo.getFullYear() - 12);
//       const user = new User(
//         '1',
//         'test@example.com',
//         'John',
//         'Doe',
//         'Password123',
//         twelveYearsAgo
//       );
//       expect(user.isValid()).toBe(false);
//     });

//     it('should be valid at age 50', () => {
//       const fiftyYearsAgo = new Date();
//       fiftyYearsAgo.setFullYear(fiftyYearsAgo.getFullYear() - 50);
//       const user = new User(
//         '1',
//         'test@example.com',
//         'John',
//         'Doe',
//         'Password123',
//         fiftyYearsAgo
//       );
//       expect(user.isValid()).toBe(true);
//     });

//     it('should be invalid when just under 13 years old', () => {
//       const date = new Date();
//       date.setFullYear(date.getFullYear() - 12);
//       date.setMonth(date.getMonth() + 1); // One month later (still 12 years old)
//       const user = new User(
//         '1',
//         'test@example.com',
//         'John',
//         'Doe',
//         'Password123',
//         date
//       );
//       expect(user.isValid()).toBe(false);
//     });
//   });

//   describe('combined validation', () => {
//     it('should be invalid if only email is invalid', () => {
//       const user = new User(
//         '1',
//         'invalid-email',
//         'John',
//         'Doe',
//         'Password123',
//         new Date('2000-01-01')
//       );
//       expect(user.isValid()).toBe(false);
//     });

//     it('should be invalid if only name is invalid', () => {
//       const user = new User(
//         '1',
//         'test@example.com',
//         '',
//         'Doe',
//         'Password123',
//         new Date('2000-01-01')
//       );
//       expect(user.isValid()).toBe(false);
//     });

//     it('should be invalid if only password is invalid', () => {
//       const user = new User(
//         '1',
//         'test@example.com',
//         'John',
//         'Doe',
//         'weak',
//         new Date('2000-01-01')
//       );
//       expect(user.isValid()).toBe(false);
//     });

//     it('should be invalid if only age is invalid', () => {
//       const twelveYearsAgo = new Date();
//       twelveYearsAgo.setFullYear(twelveYearsAgo.getFullYear() - 12);
//       const user = new User(
//         '1',
//         'test@example.com',
//         'John',
//         'Doe',
//         'Password123',
//         twelveYearsAgo
//       );
//       expect(user.isValid()).toBe(false);
//     });
//   });
// });
