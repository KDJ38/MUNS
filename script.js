// DOM(문서 객체 모델)이 모두 로드된 후 스크립트를 실행합니다.
document.addEventListener("DOMContentLoaded", function() {

    // HTML에서 사용할 요소들을 가져옵니다.
    const menuBtn = document.getElementById("menu-btn");
    const infoBtn = document.getElementById("info-btn");
    const contentDisplay = document.getElementById("content-display");

    // '치킨 메뉴' 버튼 클릭 이벤트
    menuBtn.addEventListener("click", function() {
        // 메뉴 정보를 HTML 문자열로 만듭니다.
        const menuHtml = `
            <h2>🍗 치킨 메뉴</h2>
            <ul>
                <li>후라이드 치킨: 15,000원</li>
                <li>양념 치킨: 15,000원</li>
            </ul>
        `;
        
        // content-display 영역의 내용을 변경합니다.
        contentDisplay.innerHTML = menuHtml;
    });

    // '가게 정보' 버튼 클릭 이벤트
    infoBtn.addEventListener("click", function() {
        // 가게 정보를 HTML 문자열로 만듭니다.
        const infoHtml = `
            <h2>🏠 가게 정보</h2>
            <p><strong>위치:</strong> 경기도 오산</p>
            <p><strong>전화번호:</strong> 000-0000-0000</p>
        `;
        
        // content-display 영역의 내용을 변경합니다.
        contentDisplay.innerHTML = infoHtml;
    });

});