function createOrder(){

  const customer =
    document.getElementById("customerName").value;

  const food =
    document.getElementById("foodName").value;

  if(customer === "" || food === ""){

    alert("Vui lòng nhập đầy đủ!");

    return;
  }

  localStorage.setItem(
    "orderStatus",
    "🟡 Đơn mới"
  );

  alert("Đặt hàng thành công!");

}

setInterval(() => {

  const status = getOrderStatus();

  if(status){

    document.getElementById("statusText")
      .innerText = status;
  }

},2000);