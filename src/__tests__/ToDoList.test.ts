// import {describe, expect, jest, test, it} from '@jest/globals';
// import {
//   ToDoList,
//   InvalidUserError,
//   ToDoListFullError,
//   DuplicateItemNameError,
//   ItemTooCloseError,
//   SaveError,
// } from '../ToDoList';
// import { User } from '../User';
// import { Item, InvalidItemContentError } from '../Item';
// import { EmailSenderService } from '../EmailSenderService';

// describe('ToDoList', () => {
//     let user: User;
//     let emailService: jest.Mocked<EmailSenderService>;

// //   beforeEach(() => {
// //     user = new User(
// //       'test@example.com',
// //       'John',
// //       'Doe',
// //       'Password123',
// //       new Date('2000-01-01')
// //     );
// //     emailService = {
// //       sendEmail: jest.fn(),
// //     };
// //   });

// //   describe('constructor', () => {
// //     it('should create a ToDoList with a valid user', () => {
// //       const todoList = new ToDoList(user, emailService);
// //       expect(todoList).toBeDefined();
// //     });

// //     it('should throw InvalidUserError if user is not valid', () => {
// //       const invalidUser = new User(
// //         'invalid',
// //         'John',
// //         'Doe',
// //         'Password123',
// //         new Date('2000-01-01')
// //       );
// //       expect(() => new ToDoList(invalidUser, emailService)).toThrow(
// //         InvalidUserError
// //       );
// //       expect(() => new ToDoList(invalidUser, emailService)).toThrow(
// //         'User must be valid to own a ToDoList'
// //       );
// //     });

// //     it('should throw InvalidUserError if user does not meet age requirement', () => {
// //       const tooYoung = new Date();
// //       tooYoung.setFullYear(tooYoung.getFullYear() - 10);
// //       const youngUser = new User(
// //         'test@example.com',
// //         'John',
// //         'Doe',
// //         'Password123',
// //         tooYoung
// //       );
// //       expect(() => new ToDoList(youngUser, emailService)).toThrow(
// //         InvalidUserError
// //       );
// //     });
// //   });

// //   describe('add()', () => {
// //     let todoList: ToDoList;

// //     beforeEach(() => {
// //       todoList = new ToDoList(user, emailService);
// //     });

// //     it('should add an item to an empty list', () => {
// //       const item = new Item('Task 1', 'Do something');
// //       todoList.add(item);
// //       expect(todoList.getItems()).toContain(item);
// //     });

// //     it('should add multiple items with sufficient time gap', () => {
// //       const item1 = new Item(
// //         'Task 1',
// //         'Do something',
// //         new Date(Date.now() + 0)
// //       );
// //       const item2 = new Item(
// //         'Task 2',
// //         'Do something else',
// //         new Date(Date.now() + 31 * 60 * 1000)
// //       );

// //       todoList.add(item1);
// //       todoList.add(item2);

// //       expect(todoList.getItems()).toContain(item1);
// //       expect(todoList.getItems()).toContain(item2);
// //       expect(todoList.getItems().length).toBe(2);
// //     });

// //     it('should throw ToDoListFullError when adding more than 10 items', () => {
// //       for (let i = 0; i < 10; i++) {
// //         const item = new Item(
// //           `Task ${i}`,
// //           `Do something ${i}`,
// //           new Date(Date.now() + i * 31 * 60 * 1000)
// //         );
// //         todoList.add(item);
// //       }

// //       const eleventhItem = new Item(
// //         'Task 11',
// //         'Do something',
// //         new Date(Date.now() + 10 * 31 * 60 * 1000)
// //       );
// //       expect(() => todoList.add(eleventhItem)).toThrow(ToDoListFullError);
// //       expect(() => todoList.add(eleventhItem)).toThrow(
// //         'ToDoList cannot have more than 10 items'
// //       );
// //     });

// //     it('should allow exactly 10 items', () => {
// //       for (let i = 0; i < 10; i++) {
// //         const item = new Item(
// //           `Task ${i}`,
// //           `Do something ${i}`,
// //           new Date(Date.now() + i * 31 * 60 * 1000)
// //         );
// //         todoList.add(item);
// //       }

// //       expect(todoList.getItems().length).toBe(10);
// //     });

// //     it('should throw DuplicateItemNameError for duplicate item names', () => {
// //       const item1 = new Item('Task 1', 'Do something');
// //       const item2 = new Item(
// //         'Task 1',
// //         'Do something else',
// //         new Date(Date.now() + 31 * 60 * 1000)
// //       );

// //       todoList.add(item1);
// //       expect(() => todoList.add(item2)).toThrow(DuplicateItemNameError);
// //       expect(() => todoList.add(item2)).toThrow(
// //         'Item with name "Task 1" already exists in this list'
// //       );
// //     });

// //     it('should throw ItemTooCloseError when items are less than 30 minutes apart', () => {
// //       const item1 = new Item('Task 1', 'Do something');
// //       todoList.add(item1);

// //       const item2 = new Item(
// //         'Task 2',
// //         'Do something else',
// //         new Date(item1.createdAt.getTime() + 29 * 60 * 1000)
// //       );

// //       expect(() => todoList.add(item2)).toThrow(ItemTooCloseError);
// //       expect(() => todoList.add(item2)).toThrow(
// //         'Items must be created at least 30 minutes apart'
// //       );
// //     });

// //     it('should allow adding items exactly 30 minutes apart', () => {
// //       const item1 = new Item(
// //         'Task 1',
// //         'Do something',
// //         new Date(Date.now() + 0)
// //       );
// //       todoList.add(item1);

// //       const item2 = new Item(
// //         'Task 2',
// //         'Do something else',
// //         new Date(item1.createdAt.getTime() + 30 * 60 * 1000)
// //       );
// //       todoList.add(item2);

// //       expect(todoList.getItems()).toContain(item2);
// //     });

// //     it('should allow adding items more than 30 minutes apart', () => {
// //       const item1 = new Item(
// //         'Task 1',
// //         'Do something',
// //         new Date(Date.now() + 0)
// //       );
// //       todoList.add(item1);

// //       const item2 = new Item(
// //         'Task 2',
// //         'Do something else',
// //         new Date(item1.createdAt.getTime() + 31 * 60 * 1000)
// //       );
// //       todoList.add(item2);

// //       expect(todoList.getItems()).toContain(item2);
// //     });

// //     it('should call EmailSenderService.sendEmail when 8th item is added', () => {
// //       for (let i = 0; i < 7; i++) {
// //         const item = new Item(
// //           `Task ${i}`,
// //           `Do something ${i}`,
// //           new Date(Date.now() + i * 31 * 60 * 1000)
// //         );
// //         todoList.add(item);
// //       }

// //       expect(emailService.sendEmail).not.toHaveBeenCalled();

// //       const eighthItem = new Item(
// //         'Task 8',
// //         'Do something 8',
// //         new Date(Date.now() + 7 * 31 * 60 * 1000)
// //       );
// //       todoList.add(eighthItem);

// //       expect(emailService.sendEmail).toHaveBeenCalledTimes(1);
// //       expect(emailService.sendEmail).toHaveBeenCalledWith(
// //         user,
// //         'You have added 8 items to your ToDoList!'
// //       );
// //     });

// //     it('should not call EmailSenderService for the 7th item', () => {
// //       for (let i = 0; i < 7; i++) {
// //         const item = new Item(
// //           `Task ${i}`,
// //           `Do something ${i}`,
// //           new Date(Date.now() + i * 31 * 60 * 1000)
// //         );
// //         todoList.add(item);
// //       }

// //       expect(emailService.sendEmail).not.toHaveBeenCalled();
// //     });

// //     it('should not call EmailSenderService for the 9th and 10th items', () => {
// //       for (let i = 0; i < 8; i++) {
// //         const item = new Item(
// //           `Task ${i}`,
// //           `Do something ${i}`,
// //           new Date(Date.now() + i * 31 * 60 * 1000)
// //         );
// //         todoList.add(item);
// //       }

// //       emailService.sendEmail.mockClear();

// //       const ninthItem = new Item(
// //         'Task 9',
// //         'Do something 9',
// //         new Date(Date.now() + 8 * 31 * 60 * 1000)
// //       );
// //       todoList.add(ninthItem);

// //       expect(emailService.sendEmail).not.toHaveBeenCalled();

// //       const tenthItem = new Item(
// //         'Task 10',
// //         'Do something 10',
// //         new Date(Date.now() + 9 * 31 * 60 * 1000)
// //       );
// //       todoList.add(tenthItem);

// //       expect(emailService.sendEmail).not.toHaveBeenCalled();
// //     });
// //   });

// //   describe('save()', () => {
// //     let todoList: ToDoList;

// //     beforeEach(() => {
// //       todoList = new ToDoList(user, emailService);
// //     });

// //     it('should throw SaveError when save is called', () => {
// //       const item = new Item('Task 1', 'Do something');
// //       expect(() => todoList.save(item)).toThrow(SaveError);
// //     });

// //     it('should throw SaveError with correct message', () => {
// //       const item = new Item('Task 1', 'Do something');
// //       expect(() => todoList.save(item)).toThrow(
// //         'Failed to save item to database'
// //       );
// //     });

// //     it('should verify save was called with correct arguments when mocked', () => {
// //       const item = new Item('Task 1', 'Do something');
// //       const saveSpy = jest
// //         .spyOn(todoList, 'save')
// //         .mockImplementation(() => {});

// //       todoList.save(item);

// //       expect(saveSpy).toHaveBeenCalledWith(item);
// //       expect(saveSpy).toHaveBeenCalledTimes(1);

// //       saveSpy.mockRestore();
// //     });
// //   });

// //   describe('getItems()', () => {
// //     let todoList: ToDoList;

// //     beforeEach(() => {
// //       todoList = new ToDoList(user, emailService);
// //     });

// //     it('should return empty array for new ToDoList', () => {
// //       expect(todoList.getItems()).toEqual([]);
// //     });

// //     it('should return a shallow copy of the items array', () => {
// //       const item = new Item('Task 1', 'Do something');
// //       todoList.add(item);

// //       const items1 = todoList.getItems();
// //       const items2 = todoList.getItems();

// //       expect(items1).toContain(item);
// //       expect(items1).not.toBe(items2); // Different array instances
// //     });

// //     it('should reflect added items', () => {
// //       const item1 = new Item(
// //         'Task 1',
// //         'Do something',
// //         new Date(Date.now() + 0)
// //       );
// //       const item2 = new Item(
// //         'Task 2',
// //         'Do something else',
// //         new Date(Date.now() + 31 * 60 * 1000)
// //       );

// //       todoList.add(item1);
// //       expect(todoList.getItems().length).toBe(1);

// //       todoList.add(item2);
// //       expect(todoList.getItems().length).toBe(2);
// //     });
// //   });

// //   describe('Item validation', () => {
// //     it('should not create item with content exceeding 1000 characters', () => {
// //       const longContent = 'a'.repeat(1001);
// //       expect(() => new Item('Task 1', longContent)).toThrow(
// //         InvalidItemContentError
// //       );
// //       expect(() => new Item('Task 1', longContent)).toThrow(
// //         'Item content must not exceed 1000 characters'
// //       );
// //     });

// //     it('should create item with content at exactly 1000 characters', () => {
// //       const content = 'a'.repeat(1000);
// //       expect(() => new Item('Task 1', content)).not.toThrow();
// //     });

// //     it('should create item with empty content', () => {
// //       expect(() => new Item('Task 1', '')).not.toThrow();
// //     });

// //     it('should add item with valid content to ToDoList', () => {
// //       const todoList = new ToDoList(user, emailService);
// //       const item = new Item('Task 1', 'Valid content');
// //       todoList.add(item);
// //       expect(todoList.getItems()).toContain(item);
// //     });
// //   });

// //   describe('integration tests', () => {
// //     it('should handle complete workflow', () => {
// //       const todoList = new ToDoList(user, emailService);

// //       const item1 = new Item(
// //         'First Task',
// //         'Buy groceries',
// //         new Date(Date.now() + 0)
// //       );
// //       todoList.add(item1);
// //       expect(todoList.getItems().length).toBe(1);
// //       expect(emailService.sendEmail).not.toHaveBeenCalled();

// //       const item2 = new Item(
// //         'Second Task',
// //         'Cook dinner',
// //         new Date(Date.now() + 31 * 60 * 1000)
// //       );
// //       todoList.add(item2);
// //       expect(todoList.getItems().length).toBe(2);
// //       expect(emailService.sendEmail).not.toHaveBeenCalled();

// //       expect(() => todoList.save(item1)).toThrow(SaveError);
// //     });

// //     it('should enforce all rules in sequence', () => {
// //       const todoList = new ToDoList(user, emailService);

// //       // Add 8 items with proper spacing
// //       for (let i = 0; i < 8; i++) {
// //         const item = new Item(
// //           `Task ${i}`,
// //           `Description ${i}`,
// //           new Date(Date.now() + i * 31 * 60 * 1000)
// //         );
// //         todoList.add(item);
// //       }
// //       expect("").to
// //       expect(emailService.sendEmail).toHaveBeenCalledTimes(1);
// //       expect(emailService.sendEmail).toHaveBeenCalledWith(
// //         user,
// //         'You have added 8 items to your ToDoList!'
// //       );

// //       // Try to add item with too little time gap
// //       const item9 = new Item(
// //         'Task 9',
// //         'Description 9',
// //         new Date(Date.now() + 8 * 31 * 60 * 1000 + 1000) // Only 1 second more
// //       );
// //       // This should pass because 8*31*60 + 1 seconds is way more than 30 minutes
// //       todoList.add(item9);

// //       // Verify all items were added successfully
// //       expect(todoList.getItems().length).toBe(9);
// //     });
// //   });
// });
