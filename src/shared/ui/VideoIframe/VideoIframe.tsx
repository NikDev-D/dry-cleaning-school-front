import { BUNNY_BASE_IFRAME_URL } from "../../config/bunny";

type Props = {
  videoId: string;
  autoplay?: boolean;
  className?: string;
};

export function VideoIframe({
  videoId,
  autoplay = false,
  className = "",
}: Props) {
  const src = `${BUNNY_BASE_IFRAME_URL}/${videoId}?autoplay=${autoplay}`;

  return (
    <div className="w-full aspect-video">
      <iframe
        src={src}
        allow="autoplay; fullscreen"
        loading="lazy"
        className={`w-full h-full ${className}`}
      />
    </div>
  );
}
