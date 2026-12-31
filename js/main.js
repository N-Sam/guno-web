document.documentElement.classList.add('js');
var b=document.querySelector('.menu'),n=document.querySelector('nav');
b.onclick=function(){b.setAttribute('aria-expanded',n.classList.toggle('open'))};
var f=document.getElementById('contact-form');
if(f)f.onsubmit=function(e){e.preventDefault();
location.href='mailto:info@gunno.com?subject='+encodeURIComponent('Website message from '+f.elements.fullname.value)+'&body='+encodeURIComponent(f.elements.message.value+'\n\nReply to: '+f.elements.email.value)};
