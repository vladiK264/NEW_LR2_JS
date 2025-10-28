function longest(arr, n) {
  for(z=0;z<arr.length;z++){
    for(j=0;j<arr.length-1-z;j++){
      if(arr[j].length<arr[j+1].length){
        var temp=arr[j];
        arr[j]=arr[j+1];
        arr[j+1]=temp;
      }
    }
  }
  return arr[n-1];
}