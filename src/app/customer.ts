export class Customer {
  id?: number;
  name: string;
  income: number;
  panNumber: string;
  emailId: string;
  phoneNumber: string;

  constructor(name: string = '', income: number = 0, panNumber: string = '', emailId: string = '', phoneNumber: string = '', id?: number) {
    this.id = id;
    this.name = name;
    this.income = income;
    this.panNumber = panNumber;
    this.emailId = emailId;
    this.phoneNumber = phoneNumber;
  }
}
