$(document).ready(function(){

    // Fade in form
    $("form").fadeIn(1500);

    // Highlight input fields
    $("input, textarea, select").focus(function(){
        $(this).css("background-color", "#ffffcc");
    }).blur(function(){
        $(this).css("background-color", "white");
    });

    // Slide down gender section
    $(".gender-box").slideDown(1000);

    // Submit button hover animation
    $("input[type='submit']").hover(
        function(){
            $(this).animate({opacity: "0.7"}, 200);
        },
        function(){
            $(this).animate({opacity: "1"}, 200);
        }
    );

    // Submit form effect
    $("#regForm").submit(function(e){
        e.preventDefault();
        alert("Registration Successful!");
        $(this).fadeOut(1000);
    });

});
