function getArea(){
            let base = Number(document.getElementById("val1").value);
            let height = Number(document.getElementById("val2").value);
            let area = (base * height) / 2;

            document.getElementById("area").value = area;
}