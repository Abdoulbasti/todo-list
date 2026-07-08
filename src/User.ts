export class User {
  constructor(
    public readonly id: string,
    public readonly email: string,
    public readonly firstname: string,
    public readonly lastname: string,
    public readonly password: string,
    public readonly birthDate: Date
  ) {}

  public isValid(): boolean {
    return (
      this.isEmailValid() &&
      this.isNameValid() &&
      this.isPasswordValid() &&
      this.isAgeValid()
    );
  }

  private isEmailValid(): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(this.email);
  }

  private isNameValid(): boolean {
    return this.firstname.length > 0 && this.lastname.length > 0;
  }

  private isPasswordValid(): boolean {
    if (this.password.length < 8 || this.password.length > 40) {
      return false;
    }
    const hasLowercase = /[a-z]/.test(this.password);
    const hasUppercase = /[A-Z]/.test(this.password);
    const hasDigit = /\d/.test(this.password);
    return hasLowercase && hasUppercase && hasDigit;
  }

  private isAgeValid(): boolean {
    const today = new Date();
    let age = today.getFullYear() - this.birthDate.getFullYear();
    const monthDiff = today.getMonth() - this.birthDate.getMonth();
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < this.birthDate.getDate())
    ) {
      age--;
    }
    return age >= 13;
  }
}
