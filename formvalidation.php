<?php

$conn = mysqli_connect('localhost','root','','travelwebsite') or die("database not found");


if($_SERVER['REQUEST_METHOD'] === 'POST'){


if(isset($_POST['submit-btn'])){

 $name = $_POST['name'];
$dial_code = $_POST['dial_code'];
$mobile_no = $_POST['mobile_no'];
$email = $_POST['email'];
$travel_query = $_POST['travel_query'];
$travel_date = $_POST['travel_date'];
$travellers = $_POST['travellers'];
$child_travellers = $_POST['child_travellers'];




$sql = "INSERT INTO traveldata(name,dial_code,mobile_no,email,query,travel_date,traveller_no,child_traveller)
VALUES('$name','$dial_code','$mobile_no','$email','$travel_query','$travel_date','$travellers','$child_travellers')";

if(mysqli_query($conn,$sql)){

echo"data inserted successfuly";

}
else{

echo "Error:".mysqli_error($conn);

};


}
else{

echo "error";

}

}












































































                        //    explode function

// $str = "hello world. it's a beautiful day";


// $array = explode(" ",$str);

// echo "<pre>";

// print_r($array);
// echo"</pre>";


// $array = explode(" ",$str,3);

// echo "<pre>";

// print_r($array);
// echo"</pre>";

// $array = explode(" ",$str,-1);

// echo "<pre>";

// print_r($array);
// echo"</pre>";


// $str = "red,green,orange";

// $array = explode(",",$str);

// echo"<pre>";
// print_r($array);
// echo"</pre>";



                        //  implode function

    // $array = array('hello','world!','beautiful','day!');
    
//     $str = implode(" ",$array);

//    echo $str;


// $str = implode("-",$array);

//    echo $str;


 
                    //    join function


//     $array = array('hello','world!','beautiful','day!');

// $str = join(" ",$array);

// echo$str;




?>


