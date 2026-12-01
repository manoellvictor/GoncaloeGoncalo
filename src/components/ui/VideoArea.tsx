import type { VideoArea as DadosVideoArea } from "@/lib/site-config";

/**
 * Player do vídeo de apresentação de uma área de atuação.
 *
 * Ocupa o lugar do quadro retrato 3:4 de "Como atuamos". Para um vídeo vertical
 * 9:16, 75% da largura da coluna dá exatamente a altura do quadro original, por
 * isso a moldura se ajusta à largura do vídeo e fica centralizada, sem cortar
 * rosto nem legendas. No celular, a altura é limitada a ~80% da tela para os
 * controles caberem sem rolar.
 *
 * Controles nativos, sem autoplay: o áudio é a fala do advogado, então o
 * visitante decide quando tocar. `preload="metadata"` evita baixar o arquivo
 * antes do clique.
 */
export function VideoArea({
  video,
  className,
}: {
  video: DadosVideoArea;
  className?: string;
}) {
  const proporcao = video.largura / video.altura;

  return (
    <div
      className={["mx-auto w-full lg:w-3/4", className].filter(Boolean).join(" ")}
      style={{
        // Retrato: 3/4 da coluna no desktop; no celular, limitado pela altura da tela.
        maxWidth: proporcao < 1 ? `min(100%, calc(80svh * ${proporcao}))` : undefined,
      }}
    >
      <video
        className="block h-auto w-full rounded-lg bg-primary-900"
        style={{ aspectRatio: `${video.largura} / ${video.altura}` }}
        src={video.alternativas?.length ? undefined : video.src}
        poster={video.poster}
        width={video.largura}
        height={video.altura}
        controls
        playsInline
        preload="metadata"
        aria-label={video.titulo}
        title={video.titulo}
      >
        {video.alternativas?.length ? (
          <>
            {video.alternativas.map((alt) => (
              <source key={alt.src} src={alt.src} type={alt.type} />
            ))}
            <source src={video.src} type="video/mp4" />
          </>
        ) : null}
        <a href={video.src}>Assistir ao vídeo: {video.titulo}</a>
      </video>
    </div>
  );
}
