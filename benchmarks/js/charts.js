/* GitHub Models view · reviewer capture, 3 Dec 2026. */
const scenarios = [
  {
    "bench": "DeepSWE 1.1",
    "harness": "GitHub’s own Copilot harness",
    "source": "https://benchmarks.github.com/",
    "date": "3 Dec 2026 · reviewer capture",
    "size": 100,
    "bar": 65,
    "title": "Make cross-file repository fixes",
    "rows": [
      {
        "model": "Copilot Fusion",
        "effort": "max",
        "score": 80.5,
        "usd": 4.91
      },
      {
        "model": "Copilot Fusion",
        "effort": "high",
        "score": 75.6,
        "usd": 0.91
      },
      {
        "model": "Claude Sonnet 5.5",
        "effort": "max",
        "score": 75.2,
        "usd": 7.52
      },
      {
        "model": "Claude Opus 5.5",
        "effort": "max",
        "score": 74.5,
        "usd": 11.83
      },
      {
        "model": "GPT-6.1 Sol",
        "effort": "high",
        "score": 74.2,
        "usd": 0.69
      },
      {
        "model": "GPT-6 Astra",
        "effort": "high",
        "score": 74,
        "usd": 3.82
      },
      {
        "model": "GPT-6 Astra",
        "effort": "medium",
        "score": 73.6,
        "usd": 3.27
      },
      {
        "model": "GPT-6 Astra",
        "effort": "xhigh",
        "score": 73.5,
        "usd": 4.1
      },
      {
        "model": "GPT-6.1 Sol",
        "effort": "xhigh",
        "score": 73.1,
        "usd": 0.76
      },
      {
        "model": "GPT-6.1 Sol",
        "effort": "medium",
        "score": 72.9,
        "usd": 0.54
      },
      {
        "model": "GPT-6.1 Sol",
        "effort": "max",
        "score": 72.7,
        "usd": 1.43
      },
      {
        "model": "Claude Opus 5.5",
        "effort": "medium",
        "score": 72,
        "usd": 1.65
      },
      {
        "model": "GPT-6 Astra",
        "effort": "max",
        "score": 71.7,
        "usd": 6.44
      },
      {
        "model": "Claude Opus 5.5",
        "effort": "xhigh",
        "score": 71.5,
        "usd": 4.96
      },
      {
        "model": "GPT-6.1 Terra",
        "effort": "max",
        "score": 70.8,
        "usd": 1.2
      },
      {
        "model": "GPT-6 Astra",
        "effort": "low",
        "score": 70.4,
        "usd": 2.3
      },
      {
        "model": "Claude Opus 5.5",
        "effort": "high",
        "score": 70.4,
        "usd": 2.35
      },
      {
        "model": "Claude Sonnet 5.5",
        "effort": "high",
        "score": 70.1,
        "usd": 0.78
      },
      {
        "model": "Claude Sonnet 5.5",
        "effort": "xhigh",
        "score": 69.7,
        "usd": 2.03
      },
      {
        "model": "GPT-6.1 Terra",
        "effort": "medium",
        "score": 69,
        "usd": 0.28
      },
      {
        "model": "GPT-6.1 Terra",
        "effort": "xhigh",
        "score": 68.7,
        "usd": 0.59
      },
      {
        "model": "Claude Opus 5.5",
        "effort": "low",
        "score": 67.8,
        "usd": 0.74
      },
      {
        "model": "GPT-6.1 Terra",
        "effort": "high",
        "score": 67.3,
        "usd": 0.37
      },
      {
        "model": "Copilot Fusion",
        "effort": "standard",
        "score": 67.3,
        "usd": 0.4
      },
      {
        "model": "GPT-6.1 Sol",
        "effort": "low",
        "score": 66.9,
        "usd": 0.35
      },
      {
        "model": "Claude Sonnet 5.5",
        "effort": "medium",
        "score": 63.4,
        "usd": 0.4
      },
      {
        "model": "GPT-6 Luna",
        "effort": "max",
        "score": 61.8,
        "usd": 0.15
      },
      {
        "model": "GPT-6.1 Terra",
        "effort": "low",
        "score": 60.2,
        "usd": 0.16
      },
      {
        "model": "Claude Haiku 5.5",
        "effort": "xhigh",
        "score": 57.5,
        "usd": 0.68
      },
      {
        "model": "GPT-6 Luna",
        "effort": "xhigh",
        "score": 56.5,
        "usd": 0.11
      },
      {
        "model": "Claude Haiku 5.5",
        "effort": "medium",
        "score": 55.9,
        "usd": 0.36
      },
      {
        "model": "Claude Haiku 5.5",
        "effort": "high",
        "score": 54.9,
        "usd": 0.16
      },
      {
        "model": "GPT-6 Luna",
        "effort": "high",
        "score": 54.3,
        "usd": 0.096
      },
      {
        "model": "Claude Sonnet 5.5",
        "effort": "low",
        "score": 53.5,
        "usd": 0.31
      },
      {
        "model": "GPT-6 Luna",
        "effort": "medium",
        "score": 49.4,
        "usd": 0.082
      },
      {
        "model": "Claude Haiku 5.5",
        "effort": "low",
        "score": 46.2,
        "usd": 0.1
      },
      {
        "model": "GPT-6 Luna",
        "effort": "low",
        "score": 12.6,
        "usd": 0.021
      }
    ]
  },
  {
    "bench": "Terminal-Bench 4.0",
    "harness": "GitHub’s own Copilot harness",
    "source": "https://benchmarks.github.com/",
    "date": "3 Dec 2026 · reviewer capture",
    "size": 100,
    "bar": 60,
    "title": "Repair broken pipeline jobs from the terminal",
    "rows": [
      {
        "model": "Copilot Fusion",
        "effort": "max",
        "score": 68.5,
        "usd": 7.27
      },
      {
        "model": "Claude Opus 5.5",
        "effort": "xhigh",
        "score": 62.1,
        "usd": 7.64
      },
      {
        "model": "Claude Sonnet 5.5",
        "effort": "max",
        "score": 62.1,
        "usd": 8.94
      },
      {
        "model": "Claude Opus 5.5",
        "effort": "max",
        "score": 60.6,
        "usd": 13.4
      },
      {
        "model": "Claude Sonnet 5.5",
        "effort": "xhigh",
        "score": 55.5,
        "usd": 3.06
      },
      {
        "model": "Copilot Fusion",
        "effort": "high",
        "score": 54.5,
        "usd": 1.77
      },
      {
        "model": "Claude Opus 5.5",
        "effort": "high",
        "score": 54.5,
        "usd": 3.97
      },
      {
        "model": "GPT-6.1 Sol",
        "effort": "max",
        "score": 54.2,
        "usd": 1.39
      },
      {
        "model": "GPT-6 Astra",
        "effort": "max",
        "score": 53.9,
        "usd": 6.99
      },
      {
        "model": "GPT-6 Astra",
        "effort": "high",
        "score": 51.2,
        "usd": 4.75
      },
      {
        "model": "GPT-6.1 Terra",
        "effort": "max",
        "score": 50.9,
        "usd": 1.13
      },
      {
        "model": "GPT-6 Astra",
        "effort": "xhigh",
        "score": 50.3,
        "usd": 4.71
      },
      {
        "model": "GPT-6.1 Sol",
        "effort": "high",
        "score": 50,
        "usd": 0.86
      },
      {
        "model": "GPT-6.1 Sol",
        "effort": "xhigh",
        "score": 49.7,
        "usd": 0.9
      },
      {
        "model": "GPT-6 Astra",
        "effort": "medium",
        "score": 49.7,
        "usd": 3.65
      },
      {
        "model": "Claude Opus 5.5",
        "effort": "medium",
        "score": 48.8,
        "usd": 3.51
      },
      {
        "model": "GPT-6 Astra",
        "effort": "low",
        "score": 47.9,
        "usd": 2.78
      },
      {
        "model": "GPT-6.1 Sol",
        "effort": "medium",
        "score": 47.3,
        "usd": 0.63
      },
      {
        "model": "GPT-6.1 Sol",
        "effort": "low",
        "score": 42.7,
        "usd": 0.48
      },
      {
        "model": "GPT-6.1 Terra",
        "effort": "xhigh",
        "score": 42.1,
        "usd": 0.68
      },
      {
        "model": "GPT-6.1 Terra",
        "effort": "high",
        "score": 39.7,
        "usd": 0.48
      },
      {
        "model": "GPT-6.1 Terra",
        "effort": "medium",
        "score": 38.2,
        "usd": 0.33
      },
      {
        "model": "Claude Sonnet 5.5",
        "effort": "high",
        "score": 37.6,
        "usd": 1.53
      },
      {
        "model": "Claude Opus 5.5",
        "effort": "low",
        "score": 36.4,
        "usd": 1.9
      },
      {
        "model": "Claude Sonnet 5.5",
        "effort": "medium",
        "score": 28.5,
        "usd": 0.87
      },
      {
        "model": "Claude Haiku 5.5",
        "effort": "xhigh",
        "score": 25.2,
        "usd": 1.34
      },
      {
        "model": "GPT-6.1 Terra",
        "effort": "low",
        "score": 23,
        "usd": 0.18
      },
      {
        "model": "Claude Sonnet 5.5",
        "effort": "low",
        "score": 21.8,
        "usd": 0.69
      },
      {
        "model": "Copilot Fusion",
        "effort": "standard",
        "score": 16.7,
        "usd": 0.26
      },
      {
        "model": "GPT-6 Luna",
        "effort": "max",
        "score": 14.2,
        "usd": 0.18
      },
      {
        "model": "Claude Haiku 5.5",
        "effort": "medium",
        "score": 14.2,
        "usd": 0.76
      },
      {
        "model": "Claude Haiku 5.5",
        "effort": "high",
        "score": 12.1,
        "usd": 0.19
      },
      {
        "model": "GPT-6 Luna",
        "effort": "xhigh",
        "score": 9.4,
        "usd": 0.14
      },
      {
        "model": "GPT-6 Luna",
        "effort": "high",
        "score": 8.5,
        "usd": 0.11
      },
      {
        "model": "GPT-6 Luna",
        "effort": "medium",
        "score": 6.1,
        "usd": 0.086
      },
      {
        "model": "Claude Haiku 5.5",
        "effort": "low",
        "score": 6.1,
        "usd": 0.25
      },
      {
        "model": "GPT-6 Luna",
        "effort": "low",
        "score": 0.6,
        "usd": 0.018
      }
    ]
  },
  {
    "bench": "Terminal-Bench-Science 0.1",
    "harness": "GitHub’s own Copilot harness",
    "source": "https://benchmarks.github.com/",
    "date": "3 Dec 2026 · reviewer capture",
    "size": 100,
    "bar": 50,
    "title": "Reproduce a data analysis from raw files",
    "rows": [
      {
        "model": "Copilot Fusion",
        "effort": "max",
        "score": 68.6,
        "usd": 12.17
      },
      {
        "model": "GPT-6 Astra",
        "effort": "max",
        "score": 62,
        "usd": 17.76
      },
      {
        "model": "GPT-6 Astra",
        "effort": "medium",
        "score": 58,
        "usd": 9.15
      },
      {
        "model": "Claude Opus 5.5",
        "effort": "xhigh",
        "score": 56.4,
        "usd": 11.55
      },
      {
        "model": "GPT-6 Astra",
        "effort": "xhigh",
        "score": 56.3,
        "usd": 12.13
      },
      {
        "model": "GPT-6.1 Sol",
        "effort": "xhigh",
        "score": 54.6,
        "usd": 2.56
      },
      {
        "model": "GPT-6.1 Sol",
        "effort": "medium",
        "score": 52.3,
        "usd": 1.94
      },
      {
        "model": "Copilot Fusion",
        "effort": "high",
        "score": 52.3,
        "usd": 3.88
      },
      {
        "model": "GPT-6 Astra",
        "effort": "low",
        "score": 47.7,
        "usd": 6.73
      },
      {
        "model": "Claude Sonnet 5.5",
        "effort": "xhigh",
        "score": 46,
        "usd": 6.05
      },
      {
        "model": "Claude Opus 5.5",
        "effort": "medium",
        "score": 44.6,
        "usd": 6.64
      },
      {
        "model": "GPT-6.1 Sol",
        "effort": "low",
        "score": 42.3,
        "usd": 1.3
      },
      {
        "model": "GPT-6.1 Terra",
        "effort": "xhigh",
        "score": 38.9,
        "usd": 1.41
      },
      {
        "model": "GPT-6.1 Terra",
        "effort": "medium",
        "score": 32.9,
        "usd": 0.86
      },
      {
        "model": "Claude Opus 5.5",
        "effort": "low",
        "score": 22.9,
        "usd": 3.43
      },
      {
        "model": "GPT-6.1 Terra",
        "effort": "low",
        "score": 20,
        "usd": 0.39
      },
      {
        "model": "Claude Sonnet 5.5",
        "effort": "medium",
        "score": 13.7,
        "usd": 1.5
      },
      {
        "model": "Copilot Fusion",
        "effort": "standard",
        "score": 10.3,
        "usd": 0.36
      },
      {
        "model": "Claude Sonnet 5.5",
        "effort": "low",
        "score": 9.1,
        "usd": 1.06
      },
      {
        "model": "Claude Haiku 5.5",
        "effort": "xhigh",
        "score": 9,
        "usd": 0.32
      },
      {
        "model": "GPT-6 Luna",
        "effort": "xhigh",
        "score": 4.3,
        "usd": 0.13
      },
      {
        "model": "Claude Haiku 5.5",
        "effort": "medium",
        "score": 3.6,
        "usd": 0.087
      },
      {
        "model": "GPT-6 Luna",
        "effort": "medium",
        "score": 2.3,
        "usd": 0.09
      },
      {
        "model": "Claude Haiku 5.5",
        "effort": "low",
        "score": 1.4,
        "usd": 0.062
      },
      {
        "model": "GPT-6 Luna",
        "effort": "low",
        "score": 0.6,
        "usd": 0.022
      }
    ]
  }
];

(function () {
  const ns = 'http://www.w3.org/2000/svg';
  function svgElement(tag, attributes, content) {
    const el = document.createElementNS(ns, tag);
    for (const [key, value] of Object.entries(attributes)) el.setAttribute(key, value);
    if (content !== undefined) el.textContent = content;
    return el;
  }

  function render(container) {
    const interactive = container.hasAttribute('data-interactive');
    const chooser = document.createElement('select');
    chooser.setAttribute('aria-label', 'Scenario');
    scenarios.forEach((s,i) => chooser.add(new Option(s.bench, i)));
    chooser.value = container.dataset.scenario || '0';
    const pick = document.createElement('select');
    pick.setAttribute('aria-label','Inspect model and effort');
    const tools = document.createElement('div');
    tools.className = 'chart-tools';
    if (interactive) { tools.append(chooser, pick); container.append(tools); }
    const provenance = document.createElement('p');
    provenance.className = 'plot-meta';
    container.append(provenance);
    const figure = document.createElement('div');
    figure.className = 'plot-layout';
    const svg = svgElement('svg', {viewBox:'0 0 640 310', role:'img'});
    const key = document.createElement('div');
    key.className = 'plot-key';
    figure.append(svg, key);
    container.append(figure);
    const slider = document.createElement('input');
    slider.type = 'range';
    slider.min = '-2'; slider.max = '2'; slider.step = '0.001';
    slider.setAttribute('aria-label','Budget per task, logarithmic scale');
    const readout = document.createElement('output');
    const controls = document.createElement('label');
    controls.className = 'budget';
    controls.append(slider, readout);
    if (interactive) container.append(controls);

    // Express budget and dot positions in decades, from one cent to $100.
    const x = cost => 68 + 133 * (Math.log10(cost) + 2);
    const y = score => 242 - 2.04 * score;
    const price = v => '$' + v.toFixed(v < 0.1 ? 3 : 2);
    function draw(){
      const s=scenarios[Number(chooser.value)], rows=s.rows;
      const chosen=rows[Number(pick.value)], limit=10**Number(slider.value);
      const dominated=p=>rows.some(q=>q.usd<=p.usd && q.score>=p.score && (q.usd<p.usd || q.score>p.score));
      svg.replaceChildren();
      svg.setAttribute('aria-label',s.bench+' resolution rate against average USD per task, log scale');
      const add=(tag,attrs,label)=>{const el=svgElement(tag,attrs,label);svg.append(el);return el;};
      add('text',{x:10,y:16},'Resolved (%)');
      for(const t of [0,20,40,60,80,100]){
        add('line',{x1:68,x2:600,y1:y(t),y2:y(t),stroke:'#d5dfdd'});
        add('text',{x:57,y:y(t)+5,'text-anchor':'end'},t);
      }
      for(const t of [0.01,0.1,1,10,100]){
        add('line',{x1:x(t),x2:x(t),y1:32,y2:242,stroke:'#e0e7e3'});
        add('text',{x:x(t),y:269,'text-anchor':'middle'},'$'+t);
      }
      add('text',{x:327,y:296,'text-anchor':'middle'},'Average USD per task · log scale');
      add('line',{x1:68,x2:600,y1:y(s.bar),y2:y(s.bar),stroke:'#92450d','stroke-dasharray':'6 4'});
      add('text',{x:603,y:y(s.bar)+4},s.bar+'%');
      const front=rows.filter(p=>!dominated(p)).sort((a,b)=>a.usd-b.usd);
      add('polyline',{points:front.map(p=>x(p.usd)+','+y(p.score)).join(' '),fill:'none',stroke:'#007562','stroke-width':2});
      if(interactive)add('line',{x1:x(limit),x2:x(limit),y1:25,y2:242,stroke:'#184cb9','stroke-width':3});
      const opacity=p=>interactive && p.usd>limit ? 0.28 : 1;
      rows.forEach(p=>{
        const dot=add('circle',{cx:x(p.usd),cy:y(p.score),r:5,fill:dominated(p)?'#727d80':'#007561',opacity:opacity(p)});
        dot.append(svgElement('title',{},p.model+' · '+p.effort+' · '+p.score+'% / '+price(p.usd)));
      });
      add('circle',{cx:x(chosen.usd),cy:y(chosen.score),r:9,fill:'none',stroke:'#142e2a','stroke-width':2,opacity:opacity(chosen)});
      key.innerHTML='<strong>'+chosen.model+' · '+chosen.effort+'</strong><p>'+chosen.score.toFixed(1)+'% resolved<br>'+price(chosen.usd)+' per task</p><small>Green: efficient choices<br>Grey: dominated choices<br>Dashed line: required score</small>';
      readout.textContent='Budget '+price(limit)+' per task';
    }
    function configure(){
      const s=scenarios[Number(chooser.value)];
      provenance.textContent='GitHub’s Copilot harness · '+s.bench+' · '+s.bar+'% required';
      const ordered=s.rows.map((p,i)=>({p,i})).sort((a,b)=>a.p.usd-b.p.usd || b.p.score-a.p.score);
      pick.replaceChildren();
      ordered.forEach(({p,i})=>pick.add(new Option(p.model+' · '+p.effort,i)));
      pick.value=String((interactive ? ordered[0] : ordered.find(({p})=>p.score>=s.bar)).i);
      slider.value='2';draw();
    }
    chooser.onchange=configure;pick.onchange=draw;slider.oninput=draw;
    if(interactive){
      const drag=e=>{
        const point=svg.createSVGPoint();point.x=e.clientX;point.y=e.clientY;
        const local=point.matrixTransform(svg.getScreenCTM().inverse());
        slider.value=String(-2+(local.x-68)/133);draw();
      };
      svg.style.touchAction='none';
      svg.onpointerdown=e=>{svg.setPointerCapture(e.pointerId);drag(e)};
      svg.onpointermove=e=>{if(svg.hasPointerCapture(e.pointerId))drag(e)};
    }
    configure();
  }
  document.querySelectorAll('.score-plot').forEach(render);
})();
