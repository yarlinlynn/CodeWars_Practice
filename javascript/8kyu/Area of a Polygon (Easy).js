/*
Instructions:
Write the function polygonArea(A,B,C,D) that finds the area of polygons of this type
Assume D always equals B/2.
Assume the angles formed by AB and BC are right angles.
*/

// Solution:
function polygonArea(A,B,C,D){
  return B*(A + C)/2;
}

/*
Best rated solutions:

function polygonArea(A,B,C,D){
  return D*(A+C);
}

function polygonArea(A,B,C,D){
  return A*B+D*(C-A);
}

*/