export class InvalidItemContentError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'InvalidItemContentError';
  }
}

export class Item {
  public readonly createdAt: Date;

  constructor(
    public readonly name: string,
    public readonly content: string,
    createdAt?: Date
  ) {
    if (this.content.length > 1000) {
      throw new InvalidItemContentError(
        'Item content must not exceed 1000 characters'
      );
    }
    this.createdAt = createdAt ?? new Date();
  }
}
