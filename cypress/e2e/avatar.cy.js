describe('Покупка нового аватара для тренера', function () {

it('Покупка аватара', function () {
        cy.visit('https://pokemonbattle.ru/'); // захожу на сайт Битва покемонов
        cy.get('#k_email'); // найти поле "Почта"
        cy.get('#k_email').click(); // нажимаю на поле "Почта"
        cy.get('#k_email').type('USER_LOGIN'); // ввожу верный логин
        cy.get('#k_password'); // найти поле "Пароль"
        cy.get('#k_password').click(); // нажимаю на поле "Пароль"
        cy.get('#k_password').type('USER_PASSWORD'); // ввожу верный пароль
        cy.get('.MuiButton-root'); // нахожу кнопку "Войти"
        cy.get('.MuiButton-root').click(); // нажимаю на кнопку "Войти"
        cy.get('.header_card_trainer') // найти изображение карточки тренера
        cy.get('.header_card_trainer').click(); // кликнуть по карточке тренера
        cy.wait(2000); // жду 2 секунды, чтобы все подгрузилось
        cy.get('[data-qa="shop"]') // найти кнопку "Смена аватара"
        cy.get('[data-qa="shop"]').click(); // кликнуть по кнопке "Смена аватара"
        cy.get('.available > button').first().click();  // кликаю "Купить" у первого доступного аватара
        cy.get('.payment_form_card_form > :nth-child(2) > .style_1_base_input'); // нахожу окно "Номер"
        cy.get('.payment_form_card_form > :nth-child(2) > .style_1_base_input').click(); // нажимаю на окно "Номер"
        cy.wait(1000);
        cy.get('.payment_form_card_form > :nth-child(2) > .style_1_base_input').type('4444333322221111'); // ввожу номер карты
        cy.get(':nth-child(1) > .style_1_base_input'); // нахожу окно "Cрок"
        cy.get(':nth-child(1) > .style_1_base_input').click(); // нажимаю на окно "Срок"
        cy.wait(1000);
        cy.get(':nth-child(1) > .style_1_base_input').type('1129'); // ввожу срок действия карты
        cy.get('.payment_form_card_form_inputs > :nth-child(2) > .style_1_base_input'); // нахожу окно "Код"
        cy.get('.payment_form_card_form_inputs > :nth-child(2) > .style_1_base_input'); // нажимаю на окно "Код"
        cy.wait(1000);
        cy.get('.payment_form_card_form_inputs > :nth-child(2) > .style_1_base_input').type('125'); // ввожу код карты
        cy.get('.payment_form_card_form_input_last > .style_1_base_input'); // нахожу окно "Имя"
        cy.get('.payment_form_card_form_input_last > .style_1_base_input').click(); // нажимаю на окно "Имя"
        cy.wait(1000);
        cy.get('.payment_form_card_form_input_last > .style_1_base_input').type('anastasia zefirka'); // ввожу имя
        cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment'); // нахожу кнопку "Оплатить"
        cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click(); // нажимаю на кнопку "Оплатить"
        cy.wait(2000);
        cy.get('.style_1_base_input'); // нахожу окно "Код из пуша или СМС"
        cy.get('.style_1_base_input').last().click().type('56456'); // ввожу код из смс
        cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment'); // нахожу кнопку "Оплатить"
        cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click(); // жму кнопку "Оплатить"
        cy.wait(1000);
        cy.get('.payment_status_top_title').contains('Покупка прошла успешно'); // проверяю наличие итогового успешного сообщения
        cy.get('.payment_status_top_title').should('be.visible'); // проверяю, что надпись видна пользователю 
        cy.get('.style_1_base_link_blue'); // нахожу надпись "Вернуться в магазин"
        cy.get('.style_1_base_link_blue').click(); // кликаю надпись "Вернуться в магазин"
    })
    })
