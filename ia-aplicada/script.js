'use strict';

/* ========================================= */
/* FAQ ACCORDION */
/* ========================================= */

const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach((question) => {

  question.addEventListener('click', () => {

    const answer = question.nextElementSibling;

    const isOpen =
      answer.style.maxHeight;

    document
      .querySelectorAll('.faq-answer')
      .forEach((item) => {
        item.style.maxHeight = null;
      });

    if (!isOpen) {
      answer.style.maxHeight =
        answer.scrollHeight + 'px';
    }

  });

});

/* ========================================= */
/* SCROLL REVEAL */
/* ========================================= */

const revealElements =
  document.querySelectorAll('.reveal');

const revealOnScroll = () => {

  const triggerBottom =
    window.innerHeight * 0.9;

  revealElements.forEach((element) => {

    const elementTop =
      element.getBoundingClientRect().top;

    if (elementTop < triggerBottom) {
      element.classList.add('active');
    }

  });

};

window.addEventListener(
  'scroll',
  revealOnScroll
);

window.addEventListener(
  'load',
  revealOnScroll
);