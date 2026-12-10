export default function decorate(block) {
  const [quoteRow, authorRow] = [...block.children];

  const figure = document.createElement('figure');
  const blockquote = document.createElement('blockquote');
  blockquote.append(...quoteRow.firstElementChild.childNodes);
  figure.append(blockquote);

  if (authorRow && authorRow.textContent.trim()) {
    const caption = document.createElement('figcaption');
    caption.append(...authorRow.firstElementChild.childNodes);
    figure.append(caption);
  }
  block.replaceChildren(figure);
}
