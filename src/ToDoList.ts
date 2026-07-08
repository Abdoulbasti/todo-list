import { User } from './User';
import { Item } from './Item';
import { EmailSenderService } from './EmailSenderService';

export class InvalidUserError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'InvalidUserError';
  }
}

export class ToDoListFullError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ToDoListFullError';
  }
}

export class DuplicateItemNameError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DuplicateItemNameError';
  }
}

export class ItemTooCloseError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ItemTooCloseError';
  }
}

export class SaveError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'SaveError';
  }
}

/**
 * Represents a ToDoList owned by a valid User.
 * A User must not have more than one ToDoList (this constraint is enforced
 * by the caller, not by this class).
 */
export class ToDoList {
  private items: Item[] = [];

  constructor(
    private user: User,
    private emailService: EmailSenderService
  ) {
    if (!user.isValid()) {
      throw new InvalidUserError('User must be valid to own a ToDoList');
    }
  }

  /**
   * Adds an item to the ToDoList.
   * Enforces:
   * - Maximum 10 items
   * - Unique item names within the list
   * - Minimum 30 minutes between item creation times
   * - Email notification at the 8th item
   *
   * @throws ToDoListFullError if adding would exceed 10 items
   * @throws DuplicateItemNameError if an item with the same name exists
   * @throws ItemTooCloseError if the item was created less than 30 minutes after the last item
   */
  public add(item: Item): void {
    if (this.items.length >= 10) {
      throw new ToDoListFullError(
        'ToDoList cannot have more than 10 items'
      );
    }

    if (this.items.some((i) => i.name === item.name)) {
      throw new DuplicateItemNameError(
        `Item with name "${item.name}" already exists in this list`
      );
    }

    if (this.items.length > 0) {
      const lastItem = this.items[this.items.length - 1];
      const timeDiffMilliseconds =
        item.createdAt.getTime() - lastItem.createdAt.getTime();
      const timeDiffMinutes = timeDiffMilliseconds / (1000 * 60);

      if (timeDiffMinutes < 30) {
        throw new ItemTooCloseError(
          'Items must be created at least 30 minutes apart'
        );
      }
    }

    this.items.push(item);

    if (this.items.length === 8) {
      this.emailService.sendEmail(
        this.user,
        'You have added 8 items to your ToDoList!'
      );
    }
  }

  /**
   * Simulates persisting an item to the database.
   * Always throws an exception to simulate a persistence failure.
   *
   * @throws SaveError always
   */
  public save(item: Item): void {
    throw new SaveError('Failed to save item to database');
  }

  /**
   * Returns a shallow copy of the items in this ToDoList.
   */
  public getItems(): Item[] {
    return [...this.items];
  }
}
