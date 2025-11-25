function filterRegion(region){
    let cards = document.querySelectorAll('.card');
    cards.forEach(card =>{
        if(region === 'all' || card.classList.contains(region)){
            card.style.display = 'block';
        } else{
            card.style.display = 'none';
        }
    });
}

function sendform(){
    alert("Cảm ơn bạn đã gửi liên hệ! Chúng tôi sẽ phản hồi sớm nhất.");
    return false;
}