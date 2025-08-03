function sapxep(...arr) {
    let arrxepxep = []; 
        for(let i of arr){
            if(!Array.isArray(i)) {
                console.log("mang truyen ao khong hop le")
                return;    
            }
                    arrxepxep.push(...i);

        }
        console.log(arrxepxep);
        arrxepxep.sort((a,b) => a-b);
        console.log(arrxepxep);

  

}


sapxep(sapxep([3, 1, 2], [6, 5], [4]));