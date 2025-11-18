let bankAccountOfNam = {
    STK: "88888888",
    fullName: "Nguyen Van Nam",
    PIN: "111111",
    balance: 100000,
    checkBalance(PIN) {
        if (PIN !== this.PIN) {
            document.writeln('<h1> style="color:red">Sai ma PIN</h1>');
            return;
        }
        document.writeln('<h1>So du tai khoan: ' + this.balance + '</h1>');
    },

    deposit(PIN, amount) {
        if (PIN !== this.PIN) {
            document.writeln('<h1> style="color:red">Sai ma PIN</h1>');
            return;
        }
        if (amount < 50000) {
            document.writeln('<h1 style="color:red">So tien nap vao khong hop le</h1>');
            return;
        }
        this.balance += amount;
    },

    withdraw(PIN, amount) {
        if (PIN !== this.PIN) {
            document.writeln('<h1 style="color:red">Sai ma PIN</h1>');
            return;
        }
        if (this.balance < amount) {
            document.writeln('<h1 style="color:red">so du khong du</h1>');
            return;
        }
        if (amount < 50000) {
            document.writeln('<h1 style="color:red">So tien rut ra khong hop le</h1>');
            return;
        }
        this.balance -= amount;

    }
}

bankAccountOfNam.checkBalance("111111");
bankAccountOfNam.deposit("111111", 200000);
bankAccountOfNam.checkBalance("111111");
bankAccountOfNam.withdraw("111111", 150000);
bankAccountOfNam.checkBalance("111111");


class BankAccount {
    constructor(STK, fullName, PIN, balance) {
        this.STK = STK;
        this.fullName = fullName;
        this.PIN = PIN;
        this.balance = balance;
    }

    checkBalance(PIN) {
        if (PIN !== this.PIN) {
            document.writeln('<h1> style="color:red">Sai ma PIN</h1>');
            return;
        }
        document.writeln('<h1>So du tai khoan: ' + this.balance + '</h1>');
    }

    deposit(PIN, amount) {
        if (PIN !== this.PIN) {
            document.writeln('<h1> style="color:red">Sai ma PIN</h1>');
            return;
        }
        if (amount < 50000) {
            document.writeln('<h1 style="color:red">So tien nap vao khong hop le</h1>');
            return;
        }
        this.balance += amount;
    }

    withdraw(PIN, amount) {
        if (PIN !== this.PIN) {
            document.writeln('<h1 style="color:red">Sai ma PIN</h1>');
            return;
        }
        if (this.balance < amount) {
            document.writeln('<h1 style="color:red">so du khong du</h1>');
            return;
        }
        if (amount < 50000) {
            document.writeln('<h1 style="color:red">So tien rut ra khong hop le</h1>');
            return;
        }
        this.balance -= amount;

    }
}

bankAccountOfNam.checkBalance("111111");
bankAccountOfNam.deposit("111111", 200000);
bankAccountOfNam.checkBalance("111111");
bankAccountOfNam.withdraw("111111", 150000);
bankAccountOfNam.checkBalance("111111");

//object destructuring
let { fullName, balance } = bankAccountOfNam;
document.writeln(`<h1>${fullName}</h1>`);
document.writeln(`<h1>${balance}</h1>`);


// array object
let listStudent = [
    {
        profile: {
            fullName: "Nguyen Van A",
            email: 'an@donga.edu.vn',
            age: 20,
            address: 'Ha Noi',
            phone: '0123456789'
        },

        mark: 8.0,
        print: function () {
            document.writeln(`<h1>Ho ten: ${this.profile.fullName} có điểm: ${this.mark}</h1>`);
        }
    },

    {
        profile: {
            fullName: "Nguyen Van B",
            email: 'b@donga.edu.vn',
            age: 20,
            address: 'Ha Noi',
            phone: '0223456789'
        },

        mark: 9.0,
        print: function () {
            document.writeln(`<h1>Ho ten: ${this.profile.fullName} có điểm: ${this.mark}</h1>`);
        }
    },

    {
        profile: {
            fullName: "Nguyen Van c",
            email: 'c@donga.edu.vn',
            age: 20,
            address: 'Ha Noi',
            phone: '0123456799'
        },

        mark: 5.0,
        print: function () {
            document.writeln(`<h1>Ho ten: ${this.profile.fullName} có điểm: ${this.mark}</h1>`);
        }
    },

    {
        profile: {
            fullName: "Nguyen Van D",
            email: 'd@donga.edu.vn',
            age: 20,
            address: 'Ha Noi',
            phone: '0124456789'
        },

        mark: 1.5,
        print: function () {
            document.writeln(`<h1>Ho ten: ${this.profile.fullName} có điểm: ${this.mark}</h1>`);
        }
    },

    {
        profile: {
            fullName: "Nguyen Van E",
            email: 'e@donga.edu.vn',
            age: 20,
            address: 'Ha Noi',
            phone: '0145456789'
        },

        mark: 2.0,
        print: function () {
            document.writeln(`<h1>Ho ten: ${this.profile.fullName} có điểm: ${this.mark}</h1>`);
        }
    },

    {
        profile: {
            fullName: "Nguyen Van F",
            email: 'f@donga.edu.vn',
            age: 20,
            address: 'Ha Noi',
            phone: '0433456789'
        },

        mark: 7.0,
        print: function () {
            document.writeln(`<h1>Ho ten: ${this.profile.fullName} có điểm: ${this.mark}</h1>`);
        }
    }
]


listStudent.forEach(item => {
    item.print();
})

//cho mảng object như trên
//ko dùng các hàm,thử viện có sẵn
//tìm sv có điểm cao thứ 2
function findMaxMark(arrayStudent) {
    let student = arrayStudent[0];
    for (let i = 1; i < arrayStudent.length; i++) {
        if (arrayStudent[i].mark > student.mark) {
            student = arrayStudent[i];
        }
    }
    return student; 
}

let student = findMaxMark(listStudent);
student.print();

//lọc ra danh sách sv có điểm > 5
function filterStudent(arrayStudent) {
    let student = arrayStudent[0]
    for (let i = 0; i < arrayStudent.length; i++) {
        if (arrayStudent[i].mark > 5) {
            result.push(arrayStudent[i]);
        }
    }
    return student;
}

//xóa danh sách sv bị thôi học (mark < 2)
//sắp xếp danh sách sv theo điểm giảm dần