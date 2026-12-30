# 김별 포트폴리오

Zola로 만든 사이트입니다.

## 내 컴퓨터에서 보기

Zola 0.22.0을 씁니다. Vercel에서 쓰는 버전과 같습니다. `brew install zola`로 받는 0.23 이상에서는 템플릿 문법이 달라 오류가 납니다.
처음 한 번만 이 폴더에 받습니다(Apple Silicon Mac 기준).

    curl -fsSL https://github.com/getzola/zola/releases/download/v0.22.0/zola-v0.22.0-aarch64-apple-darwin.tar.gz | tar -xz zola

그다음부터는 앞에 `./`를 붙여 실행합니다.

    ./zola serve

http://127.0.0.1:1111 을 열면 됩니다. 글을 저장하면 화면이 바로 바뀝니다.

## 고치는 곳

- 첫 화면 소개: `content/_index.md`
- 프로젝트 글: `content/portfolio/` 안의 파일
- 이력서: `content/resume.md`
- 수상, 자격증, 학력: `content/portfolio/_index.md` (이력서에도 같이 나옵니다)
- 이메일, GitHub, 프로필 사진: `config.toml`
- 색과 글자 크기: `static/style.css`

## 사진 넣기

- 프로필 사진: `static/images/`에 넣고 `config.toml`의 `photo`에 `images/파일이름`을 적습니다.
- 프로젝트 로고: 정사각형 이미지를 넣고 그 프로젝트 파일의 `logo`에 `images/파일이름`을 적습니다.

## 프로젝트 추가하기

`content/portfolio/`의 파일 하나를 복사해 내용을 바꿉니다. `weight`가 순서, `group`이 들어갈 자리(경력 또는 프로젝트)입니다.

## 글에 넣는 것

이미지는 `static/images/`에 넣고 이렇게 씁니다.

    {{ figure(src="images/ggumguri/select.png", alt="그림 설명", caption="그림 아래 글") }}

아직 이미지가 없는 자리입니다.

    {{ attach(what="넣을 화면") }}

흐름도입니다. 첫 칸이 "사람"이면 색이 채워집니다. 다섯 단계에 맞춰 만들었습니다.

    {% flow(caption="그림 아래 글") %}
    GPT | 트렌드 분석 | 짧은 설명
    사람 | 요소 고르기 | 짧은 설명
    {% end %}

## 배포

GitHub 저장소에 올린 뒤 Vercel에서 그 저장소를 가져옵니다. 빌드 설정은 `vercel.json`에 있습니다.
주소가 정해지면 `config.toml`의 `base_url`을 그 주소로 바꿉니다.

## 가로로 긴 구조도

`figure`에 `wide=true`를 넣으면 테두리가 없어지고, 휴대폰에서는 옆으로 밀어서 볼 수 있습니다.

## 휴대폰 화면 두 장을 나란히 넣기

    {{ pair(a="images/첫째.png", b="images/둘째.png", alt_a="설명", alt_b="설명", caption="그림 아래 글") }}
