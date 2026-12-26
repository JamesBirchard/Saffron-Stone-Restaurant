export const restaurantInfo = {
  name: 'Saffron & Stone',
  tagline: 'Wood-fired seasonal plates & warm hospitality.',
  address: '428 Harborview Ave, Suite 102',
  city: 'Portland, OR 97209',
  phone: '(503) 555-0194',
  email: 'reservations@saffronandstone.com',
  hours: [
    { days: 'Tue – Thu', time: '5:00 PM – 10:00 PM' },
    { days: 'Fri – Sat', time: '5:00 PM – 11:00 PM' },
    { days: 'Sun', time: '11:00 AM – 8:00 PM' },
    { days: 'Mon', time: 'Closed' },
  ],
};

export const menuCategories = ['All', 'Starters', 'Mains', 'Drinks', 'Desserts'];

export const menuItems = [
  {
    id: 1,
    category: 'Starters',
    name: 'Charred Sourdough & Whipped Ricotta',
    price: '$12',
    description:
      'Country loaf brushed with rosemary oil, lemon zest, cracked black pepper, and wildflower honey.',
    badge: 'Popular',
  },
  {
    id: 2,
    category: 'Starters',
    name: 'Roasted Heirloom Carrots',
    price: '$14',
    description:
      'Harissa glaze, herbed labneh, toasted pistachios, and fresh pomegranate seeds.',
    badge: 'Vegetarian',
  },
  {
    id: 3,
    category: 'Starters',
    name: 'Crispy Calamari & Meyer Lemon',
    price: '$16',
    description:
      'Lightly dusted squid with pickled fresno chilies and garlic saffron aioli.',
    badge: null,
  },
  {
    id: 4,
    category: 'Mains',
    name: 'Saffron Seafood Risotto',
    price: '$29',
    description:
      'Carnaroli rice slow-simmered with seared scallops, Gulf shrimp, fennel, and white wine.',
    badge: "Chef's Pick",
  },
  {
    id: 5,
    category: 'Mains',
    name: 'Wood-Fired Herb Chicken',
    price: '$26',
    description:
      'Half roasted chicken, garlic confit, blistered cherry tomatoes, and pan jus.',
    badge: null,
  },
  {
    id: 6,
    category: 'Mains',
    name: 'Braised Short Rib Pappardelle',
    price: '$31',
    description:
      'House-cut ribbon pasta, 8-hour red wine short rib ragu, aged pecorino, and parsley.',
    badge: 'Popular',
  },
  {
    id: 7,
    category: 'Mains',
    name: 'Pan-Seared Wild Mushroom Steak',
    price: '$24',
    description:
      'Lion’s mane mushroom seared in thyme butter over smoked polenta and salsa verde.',
    badge: 'Vegan',
  },
  {
    id: 8,
    category: 'Drinks',
    name: 'Spiced Blood Orange Negroni',
    price: '$14',
    description:
      'Small-batch gin, blood orange liqueur, sweet vermouth, and rosemary smoke.',
    badge: null,
  },
  {
    id: 9,
    category: 'Drinks',
    name: 'Cardamom Citrus Spritz',
    price: '$9',
    description:
      'Zero-proof blend of grapefruit, crushed green cardamom, sparkling water, and thyme.',
    badge: 'Non-Alcoholic',
  },
  {
    id: 10,
    category: 'Desserts',
    name: 'Burnt Honey Panna Cotta',
    price: '$11',
    description:
      'Silky vanilla bean custard topped with roasted figs and toasted almond crumble.',
    badge: 'Popular',
  },
  {
    id: 11,
    category: 'Desserts',
    name: 'Dark Chocolate Olive Oil Cake',
    price: '$12',
    description:
      'Warm 70% cocoa cake finished with flaky sea salt and espresso mascarpone.',
    badge: null,
  },
];

export const aboutStats = [
  { value: '12+', label: 'Local Farm Partners' },
  { value: '4.9', label: 'Average Guest Rating' },
  { value: '100%', label: 'Wood-Fired Kitchen' },
];