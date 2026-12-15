import Link from "next/link";

export default function ANTIHEROReview() {
  return (
    <main className="min-h-screen bg-[#f5f5f2] text-[#171717]">
      <header className="flex items-baseline border-b border-black/15 px-6 py-6 md:px-12">
        <Link href="/" className="font-serif text-3xl font-black tracking-tight">
          December
        </Link>
        <span className="ml-3 text-[8px] tracking-[0.22em] text-[#777]">
          MUSIC JOURNAL
        </span>
      </header>

      <article className="mx-auto max-w-[900px] px-6 py-12 md:px-12">
        <p className="mb-8 text-xs tracking-[0.2em] text-[#777]">
          ALBUM REVIEW
        </p>

        <div className="grid gap-10 md:grid-cols-[280px_1fr]">
          <img
            src="/Antihero.jpg"
            alt="ANTIHERO album cover"
            className="w-full"
          />

          <div>
            <h1 className="font-serif text-4xl font-bold">
              ANTIHERO
            </h1>
            <p className="mt-2 text-sm text-[#777]">식케이&Lil Moshpit (Sik-K&Lil Moshpit)</p>

            <div className="mt-10 border-t border-black/15 pt-5">
              <p className="text-xs tracking-widest text-[#777]">RATING</p>
              <p className="mt-2 text-5xl font-light">
                5.7<span className="text-lg text-[#777]"> / 10</span>
              </p>
            </div>

            <div className="mt-8 border-t border-black/15 pt-5 text-sm">
              <p className="text-xs tracking-widest text-[#777]">WRITTEN BY</p>
              <p className="mt-2 font-medium">
                EDITOR <span className="ml-2 text-xs text-[#777]">구선재</span>
              </p>
              <p className="mt-2 text-xs text-[#777]">2026.12.14</p>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-black/15 pt-10">
  <h2 className="mb-6 text-xs tracking-[0.2em] text-[#777]">
    REVIEW
  </h2>

  <blockquote className="my-10 border-l-2 border-[#aaff00] pl-6">
    <p className="text-lg font-semibold leading-8">
      릴 모시핏의 과감한 사운드와 식케이의 안티히어로적 모습, 그리고 초호화 멤버들로 구성되어 있는 피쳐링은 이 앨범을 들을 이유를 만들어준다. 그러나, 딱 거기까지
      (추천하는 곡들: BEEF,OK OK OK,U,DMX)
    </p>
  </blockquote>

  <p className="text-base font-normal leading-8">
    헤이터들에게 그동안 식케이는 유행하는 사운드에 숟가락을 얹기만하는 래퍼의 이미지였지만, 식케이는 이 앨범으로 그 모습을 없앴다고 볼 수 있다. 이번 앨범에서 식케이는 'Made in kcorea'에서 보여준 모습처럼 귀에 꽃아주는 전달성과 리스너들에게 쉽게 와닿는 식케이만의 개성있는 가사들을 보여줬다. 'GO WITH THE FLOW', 'NO FUCKERY', 'BEEF'로 이어지는 구간에서 식케이는 그동안 거쳐 온 수많은 스타일들 중 하나가 아닌, 근본적인 랩의 모습을 뿜어낸다. 매력적인 라인 하나에 집중하는 것이 아닌, 기본적인 래핑을 보여준 셈이다. Interlude 이후에 나오는 'okokok','U','DMX'는 릴 모시핏의 샘플링이 돋보여 이전 곡들과는 다른 듣는 재미를 준다. 'U'에서의 비트체인지,'DMX'에서의 Dean의 'Die 4 You' 샘플링이 대표적이다. 그러나, 그 이후 앨범은 점점 따분해진다. 트랙의 호흡이 다소 늘어지고, 한 바퀴를 온전히 완주하기에는 청각적 피로감이 누적되는 지점들이 너무나 많다. 노래 내에서의 변주가 조금 더 과감했더라면 하는 아쉬움이 남는다. 피쳐링으로 참여한 아티스트들도 이 부분을 해결해주지는 못한다. 식케이는 이 앨범으로 본인이 안티히어로라는 사실을 보여준 듯하다. 이전부터 게속된 스윙스를 향한 디스와 'BEEF'에 있는 권민식 4연타가 그러하다. 하지만, 그 이상을 보여주지는 못했다.
  </p>
</div>
      </article>
    </main>
  );
}