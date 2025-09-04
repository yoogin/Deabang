//1.스크립트 위로 튕기는것
$(document).on('click', 'a[href="#"]', function(e){
    e.preventDefault();
});

// slick.js
$(function(){
    $('.visual .slide').slick({
        arrows: true,
        dots: true,//인디케이트는 처음에 false로 작성 arrows를 css적용한 후 true로 
        fade: true,
        autoplay: true,
        autoplaySpeed: 4000,
        pauseOnHover: false,
        pauseOnFocus: false
    });
    $('.slick-prev').text("prev")

    $('.slide2').slick({
        arrows: false,
        dots: true, 
        slidesToShow: 2,
        slidesToScroll: 1,
        autoplay: true,
        Infinite: true,
        autoplaySpeed: 6000,
        pauseOnHover: false,
        pauseOnFocus: false
    });
    $('.slide2 #slick-slide-control10').text("서울 마곡지구 업무 용지")
    $('.slide2 #slick-slide-control11').text("서울 마곡지구 대방디엠시티2차")
    $('.slide2 #slick-slide-control12').text("서울 마곡지구 대방디엠시티 더 센텀")
    $('.slide2 #slick-slide-control13').text("광주 수완 대방노블렌드 6차")
});

 //splitting.js
$(function(){
    Splitting();  //대문자로쓴다!!!
});

// gnb
$(function(){
    $('.gnb > li > a').on('mouseenter focus', function(){
        let gnbIndex = $('.gnb > li > a').index($(this));
        // alert(gnbIndex);
        // console.log(gnbIndex);
        $('.gnb .inner').removeClass('on');
        $('.gnb .inner:eq('+ gnbIndex +')').addClass('on');
    });
    $('header').on('mouseenter blur', function(){
        $('.gnb .inner').removeClass('on');
    });
});

// scrolla.js
$(function(){
    $('.animate').scrolla({
        mobile: true,
        once: false
    });
});

// scrollDown
$(function(){
    $('.scroll').on('click', function(){
        var scrollBtn = $('scrollPos').offset().top;
        $('html, body').animate({scrollTop:(scrollBtn)},400)
    })
});

// video
$(function(){
    $('.videoBox .mask').on('click', function(){
        $(this).css({display:'none'});

    })
})