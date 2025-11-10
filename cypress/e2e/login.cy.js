import * as data from "../helpers/default_data.json"
import * as main_page from  "../locators/main_page.json"
import * as result_page from  "../locators/result_page.json"
import * as recovery_page from  "../locators/recovery_password_page.json"

describe('Автотесты для формы логина и пароля', function () {

       beforeEach('Начало теста', function () {
         cy.visit('/'); // зайти на сайт login.qa.studio
           });
        afterEach('Конец теста', function () {
         cy.get(result_page.title).should('be.visible'); // проверка, что полученный текст виден пользователю
         cy.get(result_page.close).should('be.visible'); // проверка, что крестик виден пользователю
           });

   it('Верный логин и верный пароль', function () {
        cy.get(main_page.email).type(data.login); // ввела верный логин
        cy.get(main_page.password).type(data.password); // ввела верный пароль
        cy.get(main_page.login_button).click(); // нажала войти 
        cy.get(result_page.title).contains('Авторизация прошла успешно'); //  проверяю что после авторизации вижу текст
    })

    it('Верный логин и неверный пароль', function () {
        cy.get(main_page.email).type(data.login); // ввела верный логин
        cy.get(main_page.password).type('qa_one_love7'); // ввела неверный пароль
        cy.get(main_page.login_button).click(); // нажала войти 
        cy.get(result_page.title).contains('Такого логина или пароля нет'); //  проверяю что после авторизации вижу текст
    })

    it('Неверный логин и верный пароль', function () {
        cy.get(main_page.email).type('germandolnikov.ru'); // ввела неверный логин без @
        cy.get(main_page.password).type(data.password); // ввела верный пароль
        cy.get(main_page.login_button).click(); // нажала войти 
        cy.get(result_page.title).contains('Нужно исправить проблему валидации'); //  проверяю что после авторизации вижу текст
    })

    it('Проверка восстановления пароля', function () {
        cy.get(main_page.fogot_pass_btn).click(); // нажала на кнопку "забыли пароль?"
        cy.get(recovery_page.email).type(data.login); // ввела почту для восстановления
        cy.get(recovery_page.send_button).click(); // нажала на кнопку "отправить код"
        cy.get(result_page.title).contains('Успешно отправили пароль на e-mail'); //  проверяю что текст совпадает
    })

     it('Приведение к строчным буквам в логине', function () {
        cy.get(main_page.email).type('GerMan@Dolnikov.ru'); // ввела логин с заглавными буквами
        cy.get(main_page.password).type(data.password); // ввела верный пароль
        cy.get(main_page.login_button).click(); // нажала войти 
        cy.get(result_page.title).contains('Авторизация прошла успешно'); //  проверяю что после авторизации вижу текст
    })
})
