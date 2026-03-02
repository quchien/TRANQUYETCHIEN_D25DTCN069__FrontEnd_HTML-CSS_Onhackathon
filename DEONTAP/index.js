// ================== DATA ==================
let categories = [
  "Lương","Thưởng","Ăn uống","Di chuyển",
  "Giải trí","Hóa đơn","Sức khỏe","Khác"
];

let transactions = [
  {id:1, description:"Lương tháng 1", amount:15000000, type:"Thu nhập", category:"Lương", date:"2026-01-05", note:""},
  {id:2, description:"Mua cà phê", amount:-45000, type:"Chi tiêu", category:"Ăn uống", date:"2026-01-06", note:"Highlands"},
  {id:3, description:"Đổ xăng", amount:-100000, type:"Chi tiêu", category:"Di chuyển", date:"2026-01-07", note:""},
  {id:4, description:"Thưởng Tết", amount:5000000, type:"Thu nhập", category:"Thưởng", date:"2026-01-10", note:""},
  {id:5, description:"Xem phim", amount:-120000, type:"Chi tiêu", category:"Giải trí", date:"2026-01-12", note:"CGV"},
  {id:6, description:"Tiền điện", amount:-800000, type:"Chi tiêu", category:"Hóa đơn", date:"2026-01-15", note:""},
  {id:7, description:"Khám bệnh", amount:-500000, type:"Chi tiêu", category:"Sức khỏe", date:"2026-02-02", note:""},
  {id:8, description:"Freelance", amount:3000000, type:"Thu nhập", category:"Khác", date:"2026-02-10", note:"Website"}
];

// ================== UTIL ==================
function isValidDate(dateStr){
  return /^\d{4}-\d{2}-\d{2}$/.test(dateStr);
}

function showAll(){
  if(transactions.length === 0){
    alert("Không có giao dịch.");
    return;
  }
  console.table(transactions);
}

// ================== ADD ==================
function addTransaction(){
  let id = Number(prompt("Nhập ID:"));
  if(transactions.some(t=>t.id===id)){
    alert("ID đã tồn tại!");
    return;
  }

  let description = prompt("Mô tả:");
  if(!description){
    alert("Mô tả không được rỗng!");
    return;
  }

  let amount = Number(prompt("Số tiền:"));
  if(isNaN(amount) || amount===0){
    alert("Số tiền không hợp lệ!");
    return;
  }

  let type = prompt("Loại (Thu nhập / Chi tiêu):");
  if(!type || !["thu nhập","chi tiêu"].includes(type.toLowerCase())){
    alert("Loại không hợp lệ!");
    return;
  }
  type = type.toLowerCase()==="thu nhập" ? "Thu nhập":"Chi tiêu";

  let category = prompt("Danh mục:");
  if(!categories.includes(category)){
    alert("Danh mục không hợp lệ!");
    return;
  }

  let date = prompt("Ngày (YYYY-MM-DD):");
  if(!isValidDate(date)){
    alert("Ngày không hợp lệ!");
    return;
  }

  let note = prompt("Ghi chú:");

  transactions.push({id,description,amount,type,category,date,note});
  alert("Đã thêm giao dịch " + description);
}

// ================== REMOVE ==================
function removeTransaction(){
  let id = Number(prompt("Nhập ID cần xóa:"));
  let index = transactions.findIndex(t=>t.id===id);

  if(index===-1){
    alert("Không tìm thấy!");
    return;
  }

  let confirmDelete = prompt("Xóa giao dịch này? (có/không)");
  if(confirmDelete && confirmDelete.toLowerCase()==="có"){
    transactions.splice(index,1);
    alert("Đã xóa!");
  }
}

// ================== UPDATE ==================
function updateTransaction(){
  let id = Number(prompt("Nhập ID cần sửa:"));
  let transaction = transactions.find(t=>t.id===id);

  if(!transaction){
    alert("Không tìm thấy!");
    return;
  }

  let description = prompt("Mô tả mới:", transaction.description);
  let amount = Number(prompt("Số tiền mới:", transaction.amount));
  let category = prompt("Danh mục mới:", transaction.category);
  let date = prompt("Ngày mới:", transaction.date);
  let note = prompt("Ghi chú mới:", transaction.note);

  if(!description || isNaN(amount) || amount===0 || !categories.includes(category) || !isValidDate(date)){
    alert("Dữ liệu không hợp lệ!");
    return;
  }

  transaction.description = description;
  transaction.amount = amount;
  transaction.category = category;
  transaction.date = date;
  transaction.note = note;

  alert("Đã cập nhật giao dịch ID " + id);
}

// ================== SEARCH ==================
function searchTransactions(){
  let choice = prompt("1. Tìm theo từ khóa\n2. Tìm theo số tiền");

  if(choice==="1"){
    let keyword = prompt("Nhập từ khóa:").toLowerCase();
    let result = transactions.filter(t=>
      t.description.toLowerCase().includes(keyword) ||
      t.note.toLowerCase().includes(keyword)
    );
    console.table(result);
  }

  if(choice==="2"){
    let value = Number(prompt("Nhập giá trị X:"));
    let result = transactions.filter(t=>Math.abs(t.amount)>=value);
    console.table(result);
  }
}

// ================== FILTER ==================
function filterTransactions(){
  let choice = prompt("1. Theo type\n2. Theo category");
  let result = [];

  if(choice==="1"){
    let type = prompt("Nhập loại:");
    result = transactions.filter(t=>t.type===type);
  }

  if(choice==="2"){
    let category = prompt("Nhập danh mục:");
    result = transactions.filter(t=>t.category===category);
  }

  if(result.length===0){
    alert("Không tìm thấy!");
    return;
  }

  console.table(result);

  let total = result.reduce((sum,t)=>sum+t.amount,0);
  alert("Tổng tiền: "+total+"\nSố lượng: "+result.length);
}

// ================== SORT ==================
function sortTransactions(){
  let choice = prompt("1. Theo ngày (mới nhất)\n2. Theo |amount| giảm dần");
  let copy = [...transactions];

  if(choice==="1"){
    copy.sort((a,b)=>new Date(b.date)-new Date(a.date));
  }

  if(choice==="2"){
    copy.sort((a,b)=>Math.abs(b.amount)-Math.abs(a.amount));
  }

  console.table(copy);
}

// ================== REPORT ==================
function generateReport(){
  let totalIncome = transactions
    .filter(t=>t.amount>0)
    .reduce((sum,t)=>sum+t.amount,0);

  let totalExpense = transactions
    .filter(t=>t.amount<0)
    .reduce((sum,t)=>sum+t.amount,0);

  let balance = totalIncome + totalExpense;

  let expenseByCategory = {};
  transactions
    .filter(t=>t.amount<0)
    .forEach(t=>{
      expenseByCategory[t.category] =
      (expenseByCategory[t.category]||0)+Math.abs(t.amount);
    });

  let maxCategory = Object.keys(expenseByCategory)
    .reduce((a,b)=>expenseByCategory[a]>expenseByCategory[b]?a:b,"");

  let months = {};
  transactions.forEach(t=>{
    let month = t.date.slice(0,7);
    if(!months[month]) months[month]={income:0,expense:0};
    if(t.amount>0) months[month].income+=t.amount;
    else months[month].expense+=Math.abs(t.amount);
  });

  let over70 = Object.values(months)
    .some(m=>m.expense > m.income*0.7);

  let allHaveNote = transactions.every(t=>t.note!=="" && t.note!==null);

  alert(
    "Tổng thu: "+totalIncome+
    "\nTổng chi: "+Math.abs(totalExpense)+
    "\nSố dư: "+balance+
    "\nDanh mục chi nhiều nhất: "+maxCategory+
    "\nCó tháng chi >70% thu? "+(over70?"Có":"Không")+
    "\nTất cả giao dịch có note? "+(allHaveNote?"Có":"Không")
  );
}

// ================== MENU ==================
let running = true;

while(running){
  let choice = prompt(
    "QUẢN LÝ THU CHI CÁ NHÂN\n"+
    "1. Xem tất cả\n"+
    "2. Thêm\n"+
    "3. Xóa\n"+
    "4. Sửa\n"+
    "5. Tìm kiếm\n"+
    "6. Lọc\n"+
    "7. Sắp xếp\n"+
    "8. Báo cáo\n"+
    "0. Thoát"
  );

  switch(choice){
    case "1": showAll(); break;
    case "2": addTransaction(); break;
    case "3": removeTransaction(); break;
    case "4": updateTransaction(); break;
    case "5": searchTransactions(); break;
    case "6": filterTransactions(); break;
    case "7": sortTransactions(); break;
    case "8": generateReport(); break;
    case "0": running=false; break;
    default: alert("Lựa chọn không hợp lệ!");
  }
}