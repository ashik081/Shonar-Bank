"use strict";

const loginBtn = document.querySelector("#login");

loginBtn.addEventListener("click", function () {
  const userName = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (userName === "" || password === "") {
    alert("Please enter username and password!");
    return;
  }

  const hide = document.querySelector(".container");
  hide.style.display = "none";
  const show = document.querySelector(".temp");
  show.style.display = "block";
});

// deposit

const depositBtn = document.getElementById("deposit");

depositBtn.addEventListener("click", function () {
  const depositAmount = document.getElementById("depositAmount").value;
  const depositeNum = parseFloat(depositAmount);

  const currentDepositAmount =
    document.getElementById("currentAmount").innerText;
  const currenteNum = parseFloat(currentDepositAmount);

  const totalAmount = depositeNum + currenteNum;

  document.getElementById("currentAmount").innerText = totalAmount;
  document.getElementById("depositAmount").value = "";

  //Balance

  const totalBalance = document.getElementById("totalbalance").innerText;
  const balanceNum = parseFloat(totalBalance);

  const allBalance = totalAmount + balanceNum;
  document.getElementById("totalbalance").innerText = allBalance;
});

// Withdraw

const withdrawBtn = document.getElementById("withdrawBtn");

withdrawBtn.addEventListener("click", function () {
  const withdrawAmount = document.getElementById("withdrawAmount").value;
  const withdrawAmountNum = parseFloat(withdrawAmount);

  const withdrawBalance = document.getElementById("withdrawBalance").innerText;
  const withdrawBalanceNum = parseFloat(withdrawBalance);

  const totalWithdraw = withdrawAmountNum + withdrawBalanceNum;

  document.getElementById("withdrawBalance").innerText = totalWithdraw;
  document.getElementById("withdrawAmount").value = "";

  const totalBalance = document.getElementById("totalbalance").innerText;
  const balanceNum = parseFloat(totalBalance);
  const allTotal = balanceNum - withdrawAmountNum;
  document.getElementById("totalbalance").innerText = allTotal;
});
