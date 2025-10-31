function TopVideo() {
  return (
    <video autoPlay muted loop playsInline className="background-video">
      <source src="/bg.mp4" type="video/mp4" />
    </video>
  );
}

export default TopVideo;
