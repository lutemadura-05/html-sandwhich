<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Sandwich Webpage</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background-color: #fff8e7;
      margin: 0;
      padding: 0;
    }

    header {
      background-color: #ffcc66;
      color: #3e2723;
      text-align: center;
      padding: 20px 0;
      font-size: 30px;
      font-weight: bold;
      letter-spacing: 1px;
    }

    nav {
      background-color: #f4b183;
      text-align: center;
      padding: 10px;
    }

    nav a {
      color: #3e2723;
      text-decoration: none;
      margin: 0 15px;
      font-weight: bold;
    }

    nav a:hover {
      color: white;
    }

    section {
      padding: 20px;
      max-width: 900px;
      margin: auto;
    }

    .intro {
      text-align: center;
    }

    .intro img {
      width: 60%;
      border-radius: 15px;
      box-shadow: 0 4px 10px rgba(0,0,0,0.3);
    }

    h2 {
      color: #d35400;
      border-bottom: 2px solid #ffcc66;
      padding-bottom: 5px;
    }

    ul {
      background: #fff3cd;
      padding: 15px;
      border-radius: 10px;
      list-style-type: square;
    }

    footer {
      background-color: #3e2723;
      color: white;
      text-align: center;
      padding: 15px 0;
      margin-top: 30px;
      font-size: 14px;
    }
  </style>
</head>
<body>

  <header>
    🥪 My Favorite Sandwich 🥪
  </header>

  <nav>
    <a href="#about">About</a>
    <a href="#ingredients">Ingredients</a>
    <a href="#recipe">Recipe</a>
  </nav>

  <section class="intro" id="about">
    <h2>About Sandwich</h2>
    <img src="https://upload.wikimedia.org/wikipedia/commons/4/45/Club_sandwich.png" alt="Sandwich">
    <p>
      A sandwich is a popular and quick meal made by placing fillings like vegetables, cheese, or meat
      between slices of bread. It can be served hot or cold and is loved by people of all ages.
    </p>
  </section>

  <section id="ingredients">
    <h2>Ingredients</h2>
    <ul>
      <li>2 slices of bread</li>
      <li>Butter or mayonnaise</li>
      <li>Lettuce and tomato slices</li>
      <li>Cheese slice</li>
      <li>Cucumber and onion slices</li>
      <li>Salt and pepper to taste</li>
    </ul>
  </section>

  <section id="recipe">
    <h2>How to Make a Sandwich</h2>
    <ol>
      <li>Spread butter or mayo on both slices of bread.</li>
      <li>Place lettuce, tomato, cucumber, and cheese on one slice.</li>
      <li>Sprinkle a little salt and pepper for taste.</li>
      <li>Cover with the other slice of bread.</li>
      <li>Cut diagonally and enjoy your delicious sandwich!</li>
    </ol>
  </section>

  <footer>
    © 2025 My Sandwich Project | Designed by [Your Name]
  </footer>

</body>
</html>
