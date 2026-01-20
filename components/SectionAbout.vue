<template>
  <section id="about" class="container my-5">
    <div class="row g-4 align-items-center">
      <!-- Profile column -->
      <div class="col-md-4">
        <div class="profile-card text-center p-4">
          <img id="profile-photo" class="profile-photo" src="/figures/Egypt.jpg" alt="Woody profile photo" loading="lazy">
          <h3 class="mt-3">
            <LangText en="Chun-Wei Hsu (Woody)" zh="許峻瑋（Woody）" />
          </h3>
          <p class="profile-title mb-2">
            <LangText en="Economics M.A. Student" zh="經濟學碩士生" />
          </p>
          <p class="profile-title mb-2">
            <LangText en="AI Education tool developer" zh="AI教育工具開發者" />
          </p>
          <div class="profile-meta">
            <div class="mb-1">
              <i class="fas fa-map-marker-alt me-2"></i>
              <span>
                <LangText en="Kaohsiung, Taiwan" zh="高雄，臺灣" />
              </span>
            </div>
            <div class="mb-2">
              <i class="fas fa-envelope me-2"></i>
              <a href="#contact">johannes8873@gmail.com</a>
            </div>
          </div>
          <div class="profile-social">
            <a href="https://www.linkedin.com/" target="_blank" aria-label="LinkedIn">
              <i class="fab fa-linkedin"></i>
            </a>
            <a href="https://github.com/" target="_blank" aria-label="GitHub">
              <i class="fab fa-github"></i>
            </a>
          </div>
        </div>
      </div>

      <!-- Bio + Education column -->
      <div class="col-md-8">
        <h2>
          <LangText en="About Me" zh="關於我" />
        </h2>
        <p>
          <LangText
            en="Hello, I am Chun-Wei, Hsu, also known as Woody. I am passionate about learning new knowledge and technologies and sharing them with others. The era of AI is coming, serving as a new lever that enables greater learning outcomes within the same time. Those who can effectively use AI will outpace those who cannot. I am committed to helping students leverage AI tools and am actively developing an AI teaching assistant to support learning. I look forward to exploring the infinite possibilities of AI in education with you."
            zh="我是許峻瑋，也可以叫我Woody老師，我熱衷於學習新知以及技術並與他人分享。AI時代正在來臨，是這個時代的新槓桿，讓大家能再單位時間獲取更高的學習成果，未來，能夠善用AI的人將會取代不會使用AI的人。我致力於帶領學生善用AI工具，也正積極開發AI助教來輔助學生的學習，期待與同學們一起探索AI在學習方面的無限可能。"
          />
        </p>

        <!-- Quick stats -->
        <div class="row g-3 mt-2">
          <div class="col-6 col-lg-4">
            <div class="about-stat">
              <div class="stat-number">
                <LangText en="5+" zh="5+" />
              </div>
              <div class="stat-label">
                <LangText en="Years Tutoring" zh="教學年資" />
              </div>
            </div>
          </div>
          <div class="col-6 col-lg-4">
            <div class="about-stat">
              <div class="stat-number">
                <LangText en="2" zh="2" />
              </div>
              <div class="stat-label">
                <LangText en="Disciplines" zh="跨域背景" />
              </div>
            </div>
          </div>
          <div class="col-12 col-lg-4">
            <div class="about-stat">
              <div class="stat-number">
                <LangText en="AI" zh="AI" />
              </div>
              <div class="stat-label">
                <LangText en="EdTech Focus" zh="教育科技關注" />
              </div>
            </div>
          </div>
        </div>

        <!-- Education -->
        <div class="mt-4">
          <h2>
            <LangText en="Education" zh="學歷" />
          </h2>
          <ul class="list-group list-group-flush text-center">
            <li class="list-group-item">
              <strong>
                <LangText en="University of Hamburg, Germany" zh="漢堡大學, 德國" />
              </strong><br>
              <span>
                <LangText en="Master of Arts, Department of Economics" zh="交換學生，經濟學研究所" />
              </span><br>
              <span>
                <LangText en="2023 - 2025" zh="2023 - 2025" />
              </span>
            </li>

            <li class="list-group-item">
              <strong>
                <LangText en="National Taiwan University, Taiwan" zh="國立臺灣大學, 臺灣" />
              </strong><br>
              <span>
                <LangText en="Master of Arts, Department of Economics" zh="碩士，經濟學研究所" />
              </span><br>
              <span>
                <LangText en="2023 - 2025" zh="2023 - 2025" />
              </span>
            </li>
            <li class="list-group-item">
              <strong>
                <LangText en="National Taiwan University, Taiwan" zh="國立臺灣大學, 臺灣" />
              </strong><br>
              <span>
                <LangText en="Bachelor of Science, Department of Physics" zh="學士，物理學系" />
              </span><br>
              <span>
                <LangText en="2019 - 2023" zh="2019 - 2023" />
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
