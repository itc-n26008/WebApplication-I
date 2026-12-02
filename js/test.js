const globalVal = "グローバル変数";
function printGlobal() {
  console.log(globalVal); // 参照できる
}
printGlobal();
console.log(globalVal);

function printLocal() {
  const localVar = "ローカル変数";
  console.log(localVar);
}
printLocal();
// console.log(localVar); // ReferenceError: 関数の外からは見えない

if (true) {
  let blockVar = "ブロック変数";
  console.log(blockVar);
}
// console.log(blockVar); // ReferenceError: ブロックの外からは見えない