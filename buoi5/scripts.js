//B1: Định vị các element bằng lệnh DOM:
const heightField = document.getElementById("height-field");
const weightField = document.getElementById("weight-field");
//Định vị bằng CSS Selector:
const btnSubmit = document.querySelector("#btn-submit");
const resultElement = document.getElementById("result");

//B2: Gắn sự kiện click cho button submit:
btnSubmit.addEventListener("click", (event) => {
    //Chặn hành vi mặc định của button:
    event.preventDefault();
    //chặn hiệu ứng lan truyền:
    event.stopPropagation();

    //B3:Lấy giá trị người dùng nhập vào:
    let heightValue = heightField.value / 100; //cm -> m
    let weightValue = weightField.value; //kg
    //B4:Tính BMI:

    const bmi = (weightValue / (heightValue * heightValue)).toFixed(2);

    //Hiển thị kết quả:
    resultElement.innerHTML = "Chỉ số BMI của bạn là: "
    if (bmi < 18.5) {
        resultElement.innerHTML += '<h1 style="color:blue">' + bmi + ' (Thiếu cân)</h1>';
    }
    else if (bmi >= 18.5 && bmi < 24.9) {
        resultElement.innerHTML += '<h1 style="color:black">' + bmi + ' (Bình thường)</h1>';
    }
    else if (bmi >= 25 && bmi < 29.9) {
        resultElement.innerHTML += '<h1 style="color:yellow">' + bmi + ' (Thừa cân)</h1>';
    }
    else {
        resultElement.innerHTML += '<h1 style="color:red">' + bmi + ' (Béo phì)</h1>';
    }
}
)