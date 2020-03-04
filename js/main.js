
$(document).ready(function(){
    
    emailjs.init("user_j5OORZDbeEjEtaHOrMITr")
    $('.submit-btn').click(()=>{
    
        var template_params = {
           "from_name": $("#id_first_name").val(),
           "message": $("#id_message").val(),
           "email": $("#id_email").val()
        }

        var service_id = "default_service"
        var template_id = "template_qtfcDV7L"
        emailjs.send(service_id, template_id, template_params).then(()=>{
            alert("Email sent. We will contact you soon.")
            $("#id_first_name").val("")
            $("#id_message").val("")
            $("#id_email").val("")
        },err=>{
           alert("Send email failed!\r\n Response:\n " + JSON.stringify(err))
        })

    })
    

	"use strict";

	var window_width 	 = $(window).width(),
	window_height 		 = window.innerHeight,
	header_height 		 = $(".default-header").height(),
	header_height_static = $(".site-header.static").outerHeight(),
	fitscreen 			 = window_height - header_height;


	$(".fullscreen").css("height", window_height)
	$(".fitscreen").css("height", fitscreen);

     
     // -------   Active Mobile Menu-----//

    $(".menu-bar").on('click', function(e){
        e.preventDefault();
        $("nav").toggleClass('hide');
        $("span", this).toggleClass("lnr-menu lnr-cross");
        $(".main-menu").addClass('mobile-menu');
    });
     
    $('select').niceSelect();
    $('.img-pop-up').magnificPopup({
        type: 'image',
        gallery:{
        enabled:true
        }
    });

    $('.active-bottle-carousel').owlCarousel({
        items:1,
        loop:true,
        nav: false,
        autoplay: true,
        autoplayTimeout:3000,
        autoplayHoverPause:true
    });

    $('.play-btn').magnificPopup({
        disableOn: 700,
        type: 'iframe',
        mainClass: 'mfp-fade',
        removalDelay: 160,
        preloader: false,
        fixedContentPos: false
    });



 });
