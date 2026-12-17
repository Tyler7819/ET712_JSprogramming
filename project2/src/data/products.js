// Temporary placeholder cover. Swap for real cover images later.
const img = (text) =>
  `https://placehold.co/300x450/6a1b9a/ffffff?text=${encodeURIComponent(text)}`;

export const fiction = [
  { id: 'f1', title: 'To Kill a Mockingbird', author: 'Harper Lee', price: 12.99, image: img('To Kill a Mockingbird'), description: 'A young girl in 1930s Alabama watches her father defend a Black man falsely accused of a crime.' },
  { id: 'f2', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', price: 10.99, image: img('The Great Gatsby'), description: 'A Jazz Age story of Jay Gatsby and his obsessive pursuit of Daisy Buchanan.' },
  { id: 'f3', title: 'Pride and Prejudice', author: 'Jane Austen', price: 9.99, image: img('Pride and Prejudice'), description: 'Elizabeth Bennet and Mr. Darcy navigate pride, class, and first impressions.' },
  { id: 'f4', title: 'The Catcher in the Rye', author: 'J.D. Salinger', price: 11.49, image: img('The Catcher in the Rye'), description: 'Holden Caulfield wanders New York City after being expelled from prep school.' },
  { id: 'f5', title: 'Beloved', author: 'Toni Morrison', price: 14.99, image: img('Beloved'), description: 'A formerly enslaved woman is haunted by her past in post-Civil War Ohio.' },
  { id: 'f6', title: 'The Kite Runner', author: 'Khaled Hosseini', price: 13.99, image: img('The Kite Runner'), description: 'A story of friendship, betrayal, and redemption set in Afghanistan.' },
  { id: 'f7', title: 'Little Women', author: 'Louisa May Alcott', price: 10.49, image: img('Little Women'), description: 'The four March sisters grow up during the American Civil War.' },
  { id: 'f8', title: 'Of Mice and Men', author: 'John Steinbeck', price: 8.99, image: img('Of Mice and Men'), description: 'Two migrant workers dream of owning land during the Great Depression.' },
  { id: 'f9', title: 'The Alchemist', author: 'Paulo Coelho', price: 12.49, image: img('The Alchemist'), description: 'A shepherd boy journeys to Egypt in search of treasure and his destiny.' },
];

export const mystery = [
  { id: 'm1', title: 'And Then There Were None', author: 'Agatha Christie', price: 9.99, image: img('And Then There Were None'), description: 'Ten strangers are lured to an island and killed one by one.' },
  { id: 'm2', title: 'The Girl with the Dragon Tattoo', author: 'Stieg Larsson', price: 14.99, image: img('The Girl with the Dragon Tattoo'), description: 'A journalist and a hacker investigate a decades-old disappearance.' },
  { id: 'm3', title: 'Gone Girl', author: 'Gillian Flynn', price: 13.49, image: img('Gone Girl'), description: 'When a wife vanishes, her husband becomes the prime suspect.' },
  { id: 'm4', title: 'The Hound of the Baskervilles', author: 'Arthur Conan Doyle', price: 8.99, image: img('The Hound of the Baskervilles'), description: 'Sherlock Holmes investigates the legend of a spectral hound on the moors.' },
  { id: 'm5', title: 'The Da Vinci Code', author: 'Dan Brown', price: 12.99, image: img('The Da Vinci Code'), description: 'A symbologist follows a trail of clues through art and history.' },
  { id: 'm6', title: 'Murder on the Orient Express', author: 'Agatha Christie', price: 9.49, image: img('Murder on the Orient Express'), description: 'Detective Hercule Poirot investigates a murder aboard a snowbound train.' },
  { id: 'm7', title: 'The Silence of the Lambs', author: 'Thomas Harris', price: 13.99, image: img('The Silence of the Lambs'), description: 'An FBI trainee seeks help from Hannibal Lecter to catch a serial killer.' },
  { id: 'm8', title: 'Rebecca', author: 'Daphne du Maurier', price: 11.99, image: img('Rebecca'), description: 'A new bride is haunted by the memory of her husband\'s first wife.' },
  { id: 'm9', title: 'The Big Sleep', author: 'Raymond Chandler', price: 10.99, image: img('The Big Sleep'), description: 'Private eye Philip Marlowe is hired to deal with a wealthy family\'s blackmailer.' },
];

export const fantasy = [
  { id: 's1', title: 'The Hobbit', author: 'J.R.R. Tolkien', price: 12.99, image: img('The Hobbit'), description: 'Bilbo Baggins joins a band of dwarves to reclaim treasure from a dragon.' },
  { id: 's2', title: 'Dune', author: 'Frank Herbert', price: 15.99, image: img('Dune'), description: 'Paul Atreides is drawn into a struggle for control of the desert planet Arrakis.' },
  { id: 's3', title: '1984', author: 'George Orwell', price: 9.99, image: img('1984'), description: 'A man rebels against a totalitarian state that watches everything.' },
  { id: 's4', title: 'Fahrenheit 451', author: 'Ray Bradbury', price: 10.49, image: img('Fahrenheit 451'), description: 'In a future where books are banned, a fireman begins to question his job.' },
  { id: 's5', title: 'Harry Potter and the Sorcerer\'s Stone', author: 'J.K. Rowling', price: 14.49, image: img('Harry Potter'), description: 'A boy discovers he is a wizard and begins his first year at Hogwarts.' },
  { id: 's6', title: 'The Hitchhiker\'s Guide to the Galaxy', author: 'Douglas Adams', price: 9.99, image: img('Hitchhikers Guide'), description: 'Arthur Dent escapes Earth\'s destruction in a comic journey through space.' },
  { id: 's7', title: 'Ender\'s Game', author: 'Orson Scott Card', price: 11.99, image: img('Enders Game'), description: 'A gifted child is trained at a military space school to fight an alien threat.' },
  { id: 's8', title: 'A Wizard of Earthsea', author: 'Ursula K. Le Guin', price: 10.99, image: img('A Wizard of Earthsea'), description: 'A young mage must face the shadow he unleashed through his own pride.' },
  { id: 's9', title: 'Neuromancer', author: 'William Gibson', price: 12.49, image: img('Neuromancer'), description: 'A washed-up hacker is hired for one last job in a cyberpunk future.' },
];