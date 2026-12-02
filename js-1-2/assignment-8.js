const startYear = parseInt(prompt("Enter the start year:"), 10);
const endYear = parseInt(prompt("Enter the end year:"), 10);
// 创建list，对齐html文件的id盒
// 左边是变量名，右边是可存入的数据
const targetList = document.querySelector("#target");

for (let year = startYear; year <= endYear; year++) {
  const isLeapYear =
    (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;

    //只有一个if，条件不满足时，什么都不用做
  if (isLeapYear) {
    const li = document.createElement("li");
    li.textContent = year;
    targetList.appendChild(li);
  }
}