const categories = [
  "Horror",
  "Comedy",
  "Romance ",
  "Drama",
  "Action",
  "Thriller",
  "Sci-Fi",
  "Documentary",
  "Adventure",
  "Fantasy",
  "Animation",
];

const Categories = () => {
  return (
    <div className="categories">
      {categories.map((cat, idx) => (
        <button key={idx}>{cat}</button>
      ))}
    </div>
  );
};

export default Categories;