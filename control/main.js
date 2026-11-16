
$(".key").click(function() {

    $(this).css("background-color", "gray");

    var number = $(this).val();

    $("#display").append(number);

});

$("#clear").click(function() {

    $("#display").empty();

});


 // Make keyboard buttons draggable
$(".key").draggable({
    cancel: false
});

// Make screen draggable
$(".screen").draggable();

// Make screen resizable
$(".screen").resizable({
    minWidth: 200,
    minHeight: 100
});
