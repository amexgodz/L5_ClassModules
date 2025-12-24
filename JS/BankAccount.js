// BankAccount.js
export class BankAccount {
    #accountNumber; 
    #balance;      
    #isActive;     

    constructor(accountNumber = 0, initialBalance = 0, isActive = true) {
        this.#accountNumber = accountNumber;
        this.#balance = initialBalance;
        this.#isActive = isActive;
        console.log(`Создан счет №${this.#accountNumber}`);
    }

    get accountNumber() {
        return this.#accountNumber;
    }

    set accountNumber(newNumber) {
        if (typeof newNumber === 'number' && newNumber > 0) {
            this.#accountNumber = newNumber;
            console.log(`Номер счета изменен на ${newNumber}`);
        } else {
            console.error("Некорректный номер счета.");
        }
    }

    get balance() {
        return this.#balance;
    }

    set balance(newBalance) {
        if (typeof newBalance === 'number' && newBalance >= 0) {
            this.#balance = newBalance;
        } else {
            console.error("Баланс не может быть отрицательным.");
        }
    }

    get isActive() {
        return this.#isActive;
    }

    set isActive(status) {
        if (typeof status === 'boolean') {
            this.#isActive = status;
            console.log(`Статус счета изменен на ${status ? 'Активен' : 'Неактивен'}`);
        } else {
            console.error("Статус активности должен быть булевым значением.");
        }
    }

    show() {
        console.log("--- Информация о Банковском Счете ---");
        console.log(`Номер Счета: ${this.#accountNumber}`);
        console.log(`Баланс: ${this.#balance.toFixed(2)}`);
        console.log(`Статус Активности: ${this.#isActive ? 'Активен' : 'Неактивен'}`);
        console.log("-------------------------------------");
    }

    delete() {
        console.log(`Удаление экземпляра счета №${this.#accountNumber}...`);
        
        this.#accountNumber = undefined;
        this.#balance = undefined;
        this.#isActive = undefined;

        Object.keys(this).forEach(key => delete this[key]);
        
        console.log("Экземпляр помечен для удаления.");
    }

    copy() {
        console.log(`Создана ссылка на счет №${this.#accountNumber}`);
        return this; 
    }
    
    #deposit(amount) {
        if (this.#isActive && typeof amount === 'number' && amount > 0) {
            this.#balance += amount;
            console.log(`Пополнение на ${amount}. Новый баланс: ${this.#balance.toFixed(2)}`);
        } else {
            console.error(`Невозможно пополнить счет. Счет активен: ${this.#isActive}, Сумма: ${amount}`);
        }
    }

    publicDeposit(amount) {
        this.#deposit(amount);
    }

    static clone(original) {
        if (original instanceof BankAccount) {
            const clonedAccount = new BankAccount(
                original.#accountNumber,
                original.#balance,
                original.#isActive
            );
            console.log(`Клонирован счет №${original.#accountNumber}`);
            return clonedAccount;
        }
        throw new Error("Неверный тип объекта для клонирования.");
    }
}