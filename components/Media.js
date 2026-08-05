export default function Media({ item, className, imgClassName, videoClassName }) {
  if (!item) return null;

  if (item.video) {
    return (
      <video
        className={videoClassName || className}
        src={item.video}
        poster={item.src}
        autoPlay
        loop
        muted
        playsInline
      />
    );
  }

  return <img className={imgClassName || className} src={item.src} alt={item.alt || ""} />;
}
