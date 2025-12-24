// SavingsAccount.js
import { BankAccount } from './BankAccount.js';

export class SavingsAccount extends BankAccount {
    #interestRate; 

    constructor(accountNumber, initialBalance, isActive, interestRate = 0.05) {
        super(accountNumber, initialBalance, isActive);
        
        this.#interestRate = interestRate;
        console.log(`Создан сберегательный счет со ставкой ${this.#interestRate * 100}%`);
        
        // Приватный метод родителя не наследуется и не может быть удален.
    }

    get interestRate() {
        return this.#interestRate;
    }

    set interestRate(newRate) {
        if (typeof newRate === 'number' && newRate >= 0 && newRate <= 1) {
            this.#interestRate = newRate;
            console.log(`Процентная ставка изменена на ${newRate * 100}%`);
        } else {
            console.error("Некорректная процентная ставка.");
        }
    }

    show() {
        super.show(); 
        console.log(`Процентная Ставка: ${this.#interestRate * 100}%`);
        console.log("-------------------------------------");
    }

    delete() {
        console.log(`Удаление экземпляра сберегательного счета...`);
        this.#interestRate = undefined; 
        super.delete(); 
        console.log("Экземпляр сберегательного счета помечен для удаления.");
    }

    copy() {
        console.log(`Создана ссылка на сберегательный счет.`);
        return this; 
    }

    static clone(original) {
        if (original instanceof SavingsAccount) {
            const clonedAccount = new SavingsAccount(
                original.accountNumber,
                original.balance,
                original.isActive,
                original.#interestRate 
            );
            console.log(`Клонирован сберегательный счет в новый экземпляр.`);
            return clonedAccount;
        }
        throw new Error("Неверный тип объекта для клонирования.");
    }

    calculateInterest() {
        const interest = this.balance * this.#interestRate;
        console.log(`Начисленные проценты: ${interest.toFixed(2)}`);
        this.balance = this.balance + interest;
    }
}