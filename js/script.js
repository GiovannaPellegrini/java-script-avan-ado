function filtrarTabelaClassico(){
    
    var input, filter, table, tr, td, i, txtValue;

    input = document.getElementById("filtro");
    filter = input.value.toUpperCase();
    table = document.getElementById("tabela");
    tbody = table.getElementsByTagName("tbody")[0];
    tr = table.getElementsByTagName("tr");


    for (i = 0; i < tr.length; i++){    //(length: quantidade de registros do (tr))

        td = tr[i].getElementsByTagName("td");
        var displayed = false;
        for (j = 0; j < td.length; j++){
            if (td[j].textContent.toUpperCase().indexOf(filter) > -1) { //(indexOF: encontra o mesmo conteúdo)
                displayed = true;
                break;
            }
        }
        tr[i].style.display = displayed ? "" : "none"; 
    }
}
        
const filtrarTabelaModerno = () => {

    const filtro = document.getElementById('filtro').value.toUpperCase();
    const tr = document.querySelectorAll('#tabela tbody tr');
    tr.forEach(row => {
        const visible = Array.from(row.getElementsByTagName('td')).some(td => td.textContent.toUpperCase().includes(filtro))
            row.style.display = visible ? '' : 'none';
    });
};



