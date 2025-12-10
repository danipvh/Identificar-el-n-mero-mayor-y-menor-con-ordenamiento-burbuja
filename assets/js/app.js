window.alert("Ingrese 3 números para identificar el mayor y el menor");


let lista=[];
for (let i = 0; i < 3; i++) {
    contador=i+1;
    let numero= parseFloat(prompt("Ingrese el número "+contador+":"));
    lista.push(numero);
}

do{
    n=0;
    for (let i=1; i<lista.length; i++)
        if (lista[i-1]>lista[i]){
            temp=lista[i-1];
            lista[i-1]=lista[i];
            lista[i]=temp;
            n=1;
        }
} while (n!=0);



if (lista[0]==lista[lista.length-1]){
    document.writeln("Los 3 números son iguales");
}

else{
    document.writeln("El número menor es "+lista[0]);
    document.writeln("<br>");
    document.writeln("El número mayor es "+lista[lista.length-1]);
}