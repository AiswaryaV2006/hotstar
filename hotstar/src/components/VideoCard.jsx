const VideoCard = ({ thumbnail, title, genre, duration }) => {
  return (
    <div className="video-card">
      <img src={thumbnail} alt={title} />
      <span className="duration">{duration}</span>
      <h4>{title}</h4>
      <p>{genre} genre</p>
    </div>
  );
};

export default VideoCard;