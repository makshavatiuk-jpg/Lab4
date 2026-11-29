const items = [
  {
    question: 'Як взяти книгу?',
    answer:
      'Знайдіть книгу в каталозі, позначте «Обрати книгу» і залиште заявку. Ми підготуємо видання у бібліотеці.',
  },
  {
    question: 'Скільки книг можна взяти одночасно?',
    answer: 'До 5 книг одночасно на термін до 30 днів.',
  },
  {
    question: 'Як обрати книгу для замовлення?',
    answer:
      'Позначте книги прапорцями в каталозі — вони з’являться у розділі «Обрані книги» та у формі замовлення.',
  },
  {
    question: 'Як продовжити термін користування?',
    answer:
      'Напишіть на електронну пошту slovo@example.ua або зателефонуйте за номером +38 044 123 45 67.',
  },
];

export default function Faq() {
  return (
    <>
      <h1 className="h2 mb-3">Поширені запитання</h1>
      <p className="text-body-secondary mb-4">Відповіді на головні питання про користування бібліотекою.</p>

      <div className="faq-list">
        {items.map((item, index) => (
          <details className="faq-item" key={item.question} open={index === 0}>
            <summary className="faq-question">
              <i className="bi bi-question-circle me-2 text-primary" aria-hidden="true"></i>
              {item.question}
            </summary>
            <div className="faq-answer">{item.answer}</div>
          </details>
        ))}
      </div>
    </>
  );
}
