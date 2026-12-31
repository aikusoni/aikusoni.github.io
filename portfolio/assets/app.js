(function() {
  var IMAGES = window.__PORTFOLIO_IMAGES__ || {};
  var RT_DATA = {
    async: {
      badge: "비동기 실행 분리 & 조회 경량화",
      title: "시간당 수천만 건 유입 환경에 맞춘 비동기 부하 분리와 조회 경량화",
      points: [
        "시간당 수천만 건의 이벤트가 들어오는 기존 서비스에 다단계 여정 시스템(현재 베타)을 결합하면서, 상태 판단과 외부 연동·채널 발송·통계 부하가 서로 번지지 않도록 이벤트 스트림 기반 비동기 구조로 분리했습니다.",
        "고객별 행동 순서를 맞춰야 하는 유입 구간과 병렬 처리량이 필요한 내부 구간의 분배 기준을 구분하고, 대기 단계에서는 스레드를 붙잡지 않고 상태만 저장한 뒤 바로 다음 이벤트를 처리합니다.",
        "활성화된 캠페인은 원본 수정을 잠그고 복제본으로만 변경하게 해 실행 중 조건 혼선을 막았으며, 호출이 몰리는 노출 대상 조회 API에서는 불필요한 쓰기 작업을 빼고 조건 기반 식별값·빈도 제한으로 중복 노출을 방지했습니다."
      ]
    },
    retention: {
      badge: "스텝별 상태 장기 보관 & 모니터링",
      title: "운영 모니터링과 구간 추적을 위한 스텝별 상태 장기 보관 구조",
      points: [
        "실시간 실행 판단에 쓰는 현재 여정 상태만 덮어쓰면 지나간 단계별 이력이나 장기 캠페인의 병목·이상 여부를 파악하기 어렵습니다.",
        "여정이 각 스텝을 거칠 때마다 스텝별 진행 상태와 처리 이력을 장기 보관할 수 있는 구조를 별도로 마련해 운영 모니터링 가시성을 높였습니다.",
        "장기 실행 캠페인에서도 어느 스텝에서 체류·이탈이나 발송 지연이 발생하는지 추적하고, 퍼널 분석 리포트에서도 구간별 흐름을 안정적으로 조회할 수 있게 했습니다."
      ]
    },
    guards: {
      badge: "다중 서버 동시성 처리",
      title: "서버를 여러 대 띄웠을 때 중복 실행과 타이머 꼬임을 막는 처리",
      points: [
        "1) 여정 상태 문서 버전 비교: 상태를 저장할 때마다 문서 버전을 확인해 동시에 두 서버가 건드려도 늦은 쪽은 반영하지 않고 멈춥니다.",
        "2) 대기 만료·실시간 이벤트 겹침 정리: 대기 스텝에서 두 신호가 거의 동시에 올 때 선점 키를 먼저 잡은 한쪽만 다음 스텝을 진행합니다.",
        "3) 늦게 도착한 이전 응답 무시: 재시도 등으로 지나간 단계의 응답이 뒤늦게 와도 현재 기다리는 작업 식별값과 다르면 걸러냅니다.",
        "4) 만료 대기열 분산 처리 & 병렬 분기 합류: 이미 다른 서버가 가져간 만료 행은 건너뛰어 나눠 처리하고, 병렬 분기마다 개별 타이머 키를 두어 먼저 끝난 분기만 다음 스텝으로 넘깁니다."
      ]
    },
    clock: {
      badge: "시간 제어 테스트 (Test Clock)",
      title: "정식 오픈 전 베타 단계에서의 시간 앞당김 경합 검증",
      points: [
        "수 시간~수일 대기 스텝이나 발송 제한 시간대 보류 로직은 실제 시간 흐름에 기대어 테스트하면 검증 주기가 길어지고 경계 시각 재현이 어렵습니다.",
        "정식 고객 오픈 전 베타 단계에서도 수일 대기 만료와 다중 서버 동시 도착 경합을 대용량 부하 리허설 및 제어 가능한 테스트 시계(Clock)로 미리 재현해 정합성을 검증했습니다."
      ]
    }
  };

  var RH_ENGINE_DATA = {
    comm: {
      badge: "방장 세션 중심 조율 · 4벤더 7종 모델 연결 & 답글 흐름 추적",
      title: "방장 세션이 대표로 받아 필요한 멤버만 깨우고, 팀즈형 답글과 뒷단 문서로 협업",
      points: [
        "방장 세션 단일 수신(전체 멤버 동시 반응 방지): 사용자의 일반 채팅에 모든 멤버가 깨어나 중복 응답하고 토큰을 쓰는 비효율을 막기 위해, 방장 세션(Opus 5.6)만 먼저 반응해 계획을 세우고 필요한 레포 멤버만 골라 호출합니다.",
        "역할별 7종 모델 연결 그래프: 방장 조율은 Opus 5.6, 멤버 구현·서브방은 Sonnet 5.6 · gpt-6.3-astra · gemini-4-neon, 빠른 명령 교차 검수는 Haiku 5.5, 보안 감시·요약은 워크스테이션 LiteLLM(mistral5 · muse5glimmer)으로 배정합니다.",
        "팀즈형 답글 흐름 추적 & 사람용/AI용 전달 분리: 메시지마다 답글을 달아 갈래별 채팅 흐름을 추적할 수 있으며, 채팅창에는 짧은 사람용 요약만 남기고 긴 스키마·근거·diff는 뒷단 작업 문서·노트 경로만 참조하게 넘깁니다."
      ]
    },
    tokens: {
      badge: "토큰 절감 제약 & 시스템 조작·데이터 커넥터 타 모델 교차 검수",
      title: "불필요한 토큰 소모를 막고, 멤버의 데이터 커넥터·시스템 조작을 다른 모델이 독립 검수",
      points: [
        "불필요한 토큰 소모 억제: 방장 세션 외 미호출 멤버 절전(호출된 대상만 깨우기), 작업 중 추가 지시 묶음 전달, 문맥이 길어질 때 요약 노트를 남기고 새 세션으로 인계, 반복 실패 감지 및 구독 잔여 한도에 맞춘 비율 분배를 적용했습니다.",
        "데이터 커넥터 · 시스템 조작 타 모델 검수 절차: 각 멤버가 DB·로그 데이터 커넥터를 조회하거나 시스템 조작 명령을 실행할 때 해당 모델 혼자 실행하지 않고, 별도 검수 모델(사전 명령 점검 Haiku 5.5 + 비밀키·개인정보 자동 마스킹 기반 내부 워크스테이션 mistral5)이 위험도와 쿼리·권한 적정성을 교차 검수합니다.",
        "코드·완료 보고 이종 벤더 교차 리뷰: 코드를 작성하지 않은 다른 벤더 모델(예: gpt-6.3-astra ↔ Opus 5.6)이 변경 스냅샷을 다시 읽고 테스트 실행 기록이 없으면 완료 보고를 차단합니다."
      ]
    },
    knowledge: {
      badge: "공통 규칙 공유 · 스킬 등록 · 스케줄 작업 · 브라우저/MCP/커넥터",
      title: "프로젝트 간 공통 규칙을 공유하고 스킬 등록·예약 스케줄 작업·브라우저/MCP/DB 커넥터를 통합",
      points: [
        "프로젝트 간 공통 규칙 및 작업 회고 공유: 여러 레포나 프로젝트에서 반복해서 지켜야 할 공통 규칙 문서를 방마다 일관되게 공유(변경 시에만 갱신해 토큰 절약)하고, 이전 방에서 해결한 작업 회고 노트를 다음 작업에서 참고할 수 있게 정리했습니다.",
        "스킬(Skill) 등록 및 스케줄 작업: 반복되는 작업·검증 절차를 스킬 문서로 등록해 방과 멤버에 재사용(외부 스킬 반입 시 위험한 권한 설정 제거 후 적용)하고, 정해진 시각·주기마다 실행되는 스케줄 작업(정기 점검·집계·회고 루틴)을 지원합니다.",
        "브라우저 컨트롤 · MCP · 데이터 커넥터: 격리 확인용 Playwright와 실제 로그인 크롬 탭 공유(입력·전송마다 오너 개별 승인), MCP 도구 연동, 스캔 상한과 개인정보 마스킹이 적용된 읽기 전용 데이터 커넥터를 제공합니다."
      ]
    },
    hotswap: {
      badge: "허브 · 세션 호스트 · 웹 화면 분리 & 모바일 원격 접속",
      title: "사용 중에도 세션 중단 없이 변경사항을 반영하고 WireGuard·인증서 기반 원격 제어 제공",
      points: [
        "허브/세션/도구/웹 화면 분리와 실시간 반영: 상주 세션 호스트·도구 서버·허브·웹 화면을 분리해, 다른 사용자가 작업 중일 때 룸의 새 변경사항이 올라와도 진행 중인 세션을 끊지 않고 웹 화면만 새로 반영해 업데이트 알림으로 바로 받아 쓸 수 있습니다.",
        "키 보관함 격리: 빌드·서명 키는 OS 키체인 기반으로 분리 보관해 에이전트가 원본 키 값을 직접 볼 수 없는 등록 작업으로만 실행합니다.",
        "WireGuard + 클라이언트 인증서 기반 원격 접속: 외부에서는 공유기 WireGuard VPN 안의 등록된 클라이언트 인증서 기기만 접속해 폰에서 웹 알림 확인과 질문 응답·승인을 할 수 있도록 구성하되, 업무 환경에선 보안상 끄고 개인 게임 프로젝트에서만 사용했습니다."
      ]
    }
  };

  var state = {
    activeTab: window.__INITIAL_TAB__ || "overview",
    darkMode: false,
    zfPin: "1",
    rhPin: "1",
    rtKey: "async",
    engKey: "comm",
    batchView: "compare"
  };

  var imgEls = document.querySelectorAll("[data-img-src]");
  for (var k = 0; k < imgEls.length; k++) {
    var ikey = imgEls[k].getAttribute("data-img-src");
    if (IMAGES[ikey] && IMAGES[ikey].src) imgEls[k].src = IMAGES[ikey].src;
  }

  function showToast(msg) {
    var box = document.getElementById("toastBox");
    if (!box) return;
    box.textContent = msg;
    box.classList.add("show");
    if (window.__toastTimer) clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(function() { box.classList.remove("show"); }, 2200);
  }

  function switchTab(tabId, pushHash) {
    if (!document.getElementById("panel-" + tabId)) return;
    state.activeTab = tabId;
    var btns = document.querySelectorAll(".tab-btn[data-tab]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle("active", btns[i].getAttribute("data-tab") === tabId);
    }
    var panels = document.querySelectorAll(".tab-panel");
    for (var j = 0; j < panels.length; j++) {
      panels[j].classList.toggle("active", panels[j].id === "panel-" + tabId);
    }
    if (pushHash && window.__SPA_MODE__) {
      try { history.replaceState(null, "", "#" + tabId); } catch (e) {}
    }
    window.scrollTo(0, 0);
  }

  function renderRtDetail() {
    var box = document.getElementById("rtDetailBox");
    if (!box) return;
    var d = RT_DATA[state.rtKey] || RT_DATA.async;
    var items = d.points.map(function(p) { return "<li>" + p + "</li>"; }).join("");
    box.innerHTML = '<span class="eyebrow">' + d.badge + '</span><h3>' + d.title + '</h3><ul>' + items + '</ul>';
  }

  function renderRhEngine() {
    var box = document.getElementById("rhEngineDetail");
    if (!box) return;
    var d = RH_ENGINE_DATA[state.engKey] || RH_ENGINE_DATA.comm;
    var items = d.points.map(function(p) { return "<li>" + p + "</li>"; }).join("");
    box.innerHTML = '<span class="eyebrow teal">' + d.badge + '</span><h3>' + d.title + '</h3><ul>' + items + '</ul>';
  }

  function renderBatchView() {
    var c = document.getElementById("batchComparisonContainer");
    var b = document.getElementById("batchBeforeCard");
    var a = document.getElementById("batchAfterCard");
    if (!c || !b || !a) return;
    if (state.batchView === "before") {
      c.style.gridTemplateColumns = "1fr";
      b.style.display = "block"; a.style.display = "none";
    } else if (state.batchView === "after") {
      c.style.gridTemplateColumns = "1fr";
      b.style.display = "none"; a.style.display = "block";
    } else {
      c.style.gridTemplateColumns = "";
      b.style.display = "block"; a.style.display = "block";
    }
  }

  document.addEventListener("click", function(e) {
    var t = e.target;
    var tabBtn = t.closest ? t.closest(".tab-btn[data-tab]") : null;
    if (tabBtn) { e.preventDefault(); switchTab(tabBtn.getAttribute("data-tab"), true); return; }
    var gotoCard = t.closest ? t.closest("[data-goto]") : null;
    if (gotoCard) { switchTab(gotoCard.getAttribute("data-goto"), true); return; }

    var zfPin = t.closest ? t.closest("[data-zf-pin],[data-zf-card]") : null;
    if (zfPin) {
      var v = zfPin.getAttribute("data-zf-pin") || zfPin.getAttribute("data-zf-card");
      state.zfPin = v;
      document.querySelectorAll("[data-zf-pin]").forEach(function(el) { el.classList.toggle("active", el.getAttribute("data-zf-pin") === v); });
      document.querySelectorAll("[data-zf-card]").forEach(function(el) { el.classList.toggle("active", el.getAttribute("data-zf-card") === v); });
      return;
    }

    var rhPin = t.closest ? t.closest("[data-rh-pin],[data-rh-card]") : null;
    if (rhPin) {
      var rv = rhPin.getAttribute("data-rh-pin") || rhPin.getAttribute("data-rh-card");
      state.rhPin = rv;
      document.querySelectorAll("[data-rh-pin]").forEach(function(el) { el.classList.toggle("active", el.getAttribute("data-rh-pin") === rv); });
      document.querySelectorAll("[data-rh-card]").forEach(function(el) { el.classList.toggle("active", el.getAttribute("data-rh-card") === rv); });
      return;
    }

    var rtBtn = t.closest ? t.closest("[data-rt]") : null;
    if (rtBtn) {
      state.rtKey = rtBtn.getAttribute("data-rt");
      document.querySelectorAll("[data-rt]").forEach(function(el) { el.classList.toggle("active", el.getAttribute("data-rt") === state.rtKey); });
      renderRtDetail();
      return;
    }

    var engBtn = t.closest ? t.closest("[data-eng]") : null;
    if (engBtn) {
      state.engKey = engBtn.getAttribute("data-eng");
      document.querySelectorAll("[data-eng]").forEach(function(el) { el.classList.toggle("active", el.getAttribute("data-eng") === state.engKey); });
      renderRhEngine();
      return;
    }

    var bvBtn = t.closest ? t.closest("[data-bview]") : null;
    if (bvBtn) {
      state.batchView = bvBtn.getAttribute("data-bview");
      document.querySelectorAll("[data-bview]").forEach(function(el) { el.classList.toggle("active", el.getAttribute("data-bview") === state.batchView); });
      renderBatchView();
      return;
    }

    var zoomEl = t.closest ? t.closest("[data-zoom]") : null;
    if (zoomEl) {
      var zk = zoomEl.getAttribute("data-zoom");
      var info = IMAGES[zk];
      if (info && info.src) {
        document.getElementById("lightboxImg").src = info.src;
        document.getElementById("lightboxCaption").textContent = info.caption || "";
        document.getElementById("lightboxModal").classList.add("open");
      }
      return;
    }

    if (t.id === "closeLightboxBtn" || t.id === "lightboxModal") {
      document.getElementById("lightboxModal").classList.remove("open");
      return;
    }

    if (t.id === "themeToggleBtn") {
      state.darkMode = !state.darkMode;
      document.documentElement.setAttribute("data-theme", state.darkMode ? "dark" : "light");
      t.textContent = state.darkMode ? "라이트 모드" : "다크 모드";
      try { localStorage.setItem("portfolio_theme", state.darkMode ? "dark" : "light"); } catch (err) {}
      return;
    }

    if (t.id === "copyEmailBtn") {
      var email = "aikusoni@gmail.com";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function() { showToast("이메일 주소 복사 완료: " + email); });
      } else {
        showToast(email);
      }
    }
  });

  document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") document.getElementById("lightboxModal").classList.remove("open");
  });

  try {
    if (localStorage.getItem("portfolio_theme") === "dark") {
      state.darkMode = true;
      document.documentElement.setAttribute("data-theme", "dark");
      var tb = document.getElementById("themeToggleBtn");
      if (tb) tb.textContent = "라이트 모드";
    }
  } catch (err) {}

  if (window.__SPA_MODE__) {
    var initHash = (location.hash || "").replace(/^#/, "");
    if (initHash && document.getElementById("panel-" + initHash)) switchTab(initHash, false);
  }
  renderRtDetail();
  renderRhEngine();
  renderBatchView();
})();
