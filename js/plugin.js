jQuery(function() {

"use strict"; 

 // Coreation preloader
 
 $(window).on('load',function(){
    $("#loading .loading-center").fadeOut(1000,function(){
           $(this).parent().fadeOut(500,function()
                   {
                       $("body").css("overflow-y","auto");
                       $(this).remove(); 
                    });
     });
   });

   $(".megamenu li a.drop-down").on("click",function(){
       $(this).toggleClass("active").parent("li").siblings("li").find("a").removeClass("active");
   
    
   });
   $(window).on("click",function(){  
    if( $(".megamenu .drop-down").next("div").is(":visible")){
        $(".megamenu .drop-down-container").fadeOut("slow");
        $(this).next("div").slideToggle("slow");
        // $(this).next("div").slideUp(".normal")
    }
});
  
//typed messages
var typed = new Typed('.core-messages', {
    strings: ["Welcome to<span> creativity </span> hub", "where top <span> talents </span> innovate","Your ideas are <span> simply </span> written","And be transformed into <span>reality</span>"],
    typeSpeed: 60,
    backDelay:900,
    loop: false,
    // contentType: 'html',
    showCursor: false,
    fadeOut: true,
});

// wow animation
var wow = new WOW(
{
    animateClass: 'animated',
    offset:       50
}
);
wow.init();

//scrollbtn animate
(function animate(){
    $(".scroll-btn span").animate({ top:"4px"},1000).animate({ top:"-12px"},1000,function(){ animate();});
})();


//scroll with animation
$(".megamenu>li a.nodrop-down,.scroll-btn").click(function(e){
    e.preventDefault();
    $("body,html").animate({
    scrollTop:$($(this).data("scroll")).offset().top-$(".main-header ").innerHeight(),
    },2000)

})
//syn navbar links with section  when scrolling add active class to link 
$(window).scroll(function(){
    $(".Sync-link").each(function(){

    if($(window).scrollTop() > $(this) .offset().top-$(".main-header ").innerHeight())
    {
    var partId ="#"+$(this).attr("id");
    $('.megamenu>li a.nodrop-down').removeClass("active");
    $('.megamenu>li a.nodrop-down[data-scroll="'+ partId +'"]').addClass("active");

    //or
    // if(!$('.menu li a[data-scroll="'+ partId +'"]').hasClass('active'))
    //     {
    //         $('.menu li a[data-scroll="'+ partId +'"]').addClass('active')
    //     }


    }
});
});

//clients slick slider
$('.slider-wrap-1').slick({
    slidesToShow: 4,
    slidesToScroll: 4,
    pauseOnFocus:false,
    pauseOnHover:false,
    prevArrow: '<i class="fa fa-angle-right"></i>',
    nextArrow: '<i class="fa fa-angle-left"></i>',
    autoplay:true,
    infinite: true,
    speed: 1000,
    variableWidth: true,
    responsive: [{
        breakpoint: 768,
        settings: {
        arrows: false,
        slidesToShow: 3,
        slidesToScroll: 1,
        variableWidth: false,
        }
    },
    {
    breakpoint: 480,
    settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        variableWidth: false,
     }
    },

]

});
//testmonial slick slider
$('.slider-wrap-2').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    pauseOnFocus:false,
    pauseOnHover:false,
    autoplay:true,
    infinite: true,
    speed: 1000,
    arrows:false,
    dots: false,
    responsive: [{
        breakpoint: 768,
        settings: {
        arrows: false,
        slidesToShow: 1,
        slidesToScroll: 1,
        variableWidth: false,
    }
},
{
breakpoint: 480,
settings: {
    slidesToShow: 1,
    slidesToScroll: 1,
    variableWidth: false,
    }
},

]

});


});