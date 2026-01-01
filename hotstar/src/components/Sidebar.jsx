const Sidebar = () => {
  return (
    <aside className="sidebar">
      <h2 className="logo">Disney Hotstar</h2>
      
      <div className="favorites">
        <h4>Home</h4>
        <ul>
          <li>Trending</li>
          <li>Recently Watched</li>
          <li>Saved Videos</li>
          <li>Category</li>
          <li>Favourites</li>
        </ul>
        <ul>
        <li><b>Highlights</b></li>
        <li>Anime</li>
        <li>Series</li>
        <li>Movies</li>
        <li>Sports</li>
        <li>Live</li>
        <li>Documentry</li>
      </ul>
      </div>
      <button className="download-btn">Download App</button>
    </aside>
  );
};

export default Sidebar;