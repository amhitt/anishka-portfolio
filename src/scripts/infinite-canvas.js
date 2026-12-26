class DesignCanvas extends HTMLElement {
  connectedCallback() {
    if (this.ready) return;
    this.ready = true;
    const surface = this.querySelector('.surface');
    const world = this.querySelector('.world');
    const resetButton = this.querySelector('[data-zoom=reset]');
    const dialog = this.querySelector('dialog');
    const pointers = new Map();
    let x = 0, y = 0, scale = 1, initial = 1, frame = 0;
    let dragged = false, origin;
    let activeShot = null, front = 0;
    let grabX = 0, grabY = 0;
    function draw() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        world.style.transform = `translate3d(${x}px,${y}px,0) scale(${scale})`;
        let spacing = 24 * scale;
        if (spacing > 0) {
          while (spacing < 12) spacing *= 2;
          while (spacing > 48) spacing /= 2;
          surface.style.backgroundSize = `${spacing}px ${spacing}px`;
          surface.style.backgroundPosition = `${x % spacing}px ${y % spacing}px`;
        }
        resetButton.textContent = Math.round(scale / initial * 100) + '%';
        frame = 0;
      });
    }
    function reset() {
      if (!surface.clientWidth) return;
      const mobile = surface.clientWidth < 600;
      initial = mobile ? Math.min(surface.clientWidth / 480, surface.clientHeight / 620)
                       : Math.min(surface.clientWidth / 1300, surface.clientHeight / 690);
      scale = initial;
      x = surface.clientWidth / 2 - (mobile ? 550 : 650) * scale;
      y = surface.clientHeight / 2 - 345 * scale;
      draw();
    }
    new ResizeObserver(reset).observe(surface);
    const filters = this.querySelectorAll('[data-filter]');
    const shots = world.querySelectorAll('.shot');
    for (const filter of filters) {
      filter.onclick = () => {
        const category = filter.dataset.filter;
        for (const button of filters) button.setAttribute('aria-pressed', String(button === filter));
        for (const shot of shots) shot.hidden = category !== 'all' && shot.dataset.category !== category;
        reset();
        if (category !== 'all') {
          const visible = [...shots].filter(shot => !shot.hidden);
          const left = Math.min(...visible.map(shot => shot.offsetLeft));
          const right = Math.max(...visible.map(shot => shot.offsetLeft + shot.offsetWidth));
          const top = Math.min(...visible.map(shot => shot.offsetTop));
          const bottom = Math.max(...visible.map(shot => shot.offsetTop + shot.offsetHeight));
          scale = Math.min((surface.clientWidth - 32) / (right - left), (surface.clientHeight - 32) / (bottom - top), 2);
          x = (surface.clientWidth - (left + right) * scale) / 2;
          y = (surface.clientHeight - (top + bottom) * scale) / 2;
          draw();
        }
      };
    }
    function zoom(factor, px, py) {
      const next = Math.max(initial * .3, Math.min(initial * 6, scale * factor));
      x = px - (px - x) * next / scale;
      y = py - (py - y) * next / scale;
      scale = next;
      draw();
    }
    this.querySelectorAll('[data-zoom]').forEach(button => button.onclick = () => {
      if (button === resetButton) return reset();
      zoom(button.dataset.zoom === 'in' ? 1.25 : .8, surface.clientWidth / 2, surface.clientHeight / 2);
    });
    surface.addEventListener('wheel', e => {
      e.preventDefault();
      const bounds = surface.getBoundingClientRect();
      const delta = e.deltaY * (e.deltaMode === 1 ? 16 : 1);
      zoom(Math.exp(-Math.max(-160, Math.min(160, delta)) * .004), e.clientX - bounds.left, e.clientY - bounds.top);
    }, { passive:false });
    function gesture() {
      const [a,b] = pointers.values();
      if (!b) return { x:a.x, y:a.y, distance:0 };
      return { x:(a.x+b.x)/2, y:(a.y+b.y)/2, distance:Math.hypot(a.x-b.x,a.y-b.y) };
    }
    surface.onpointerdown = e => {
      if (e.button !== 0 || pointers.size >= 2) return;
      if (!pointers.size) {
        dragged = false;
        origin = {x:e.clientX, y:e.clientY};
        activeShot = e.target.closest('.shot');
        if (activeShot) {
          const bounds = surface.getBoundingClientRect();
          grabX = (e.clientX - bounds.left - x) / scale - parseFloat(activeShot.style.left);
          grabY = (e.clientY - bounds.top - y) / scale - parseFloat(activeShot.style.top);
        }
      } else {
        activeShot = null;
        dragged = true;
      }
      pointers.set(e.pointerId, {x:e.clientX,y:e.clientY});
      (e.target.closest('.shot') || surface).setPointerCapture(e.pointerId);
    };
    surface.onpointermove = e => {
      if (!pointers.has(e.pointerId)) return;
      const before = gesture();
      pointers.set(e.pointerId, {x:e.clientX,y:e.clientY});
      if (!dragged && Math.hypot(e.clientX-origin.x,e.clientY-origin.y)<4) return;
      if (activeShot) {
        if (!dragged) activeShot.style.zIndex = String(++front);
        dragged = true;
        const bounds = surface.getBoundingClientRect();
        activeShot.style.left = ((e.clientX - bounds.left - x) / scale - grabX) + 'px';
        activeShot.style.top = ((e.clientY - bounds.top - y) / scale - grabY) + 'px';
        return;
      }
      dragged = true;
      const after = gesture();
      x += after.x-before.x;
      y += after.y-before.y;
      if (before.distance && after.distance) {
        const rect = surface.getBoundingClientRect();
        zoom(after.distance/before.distance, after.x-rect.left, after.y-rect.top);
      }
      draw();
    };
    surface.onpointerup = surface.onpointercancel = surface.onlostpointercapture = e => pointers.delete(e.pointerId);
    surface.onkeydown = e => {
      const step = {ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,60],ArrowDown:[0,-60]}[e.key];
      if (!step) return;
      e.preventDefault();
      x += step[0]; y += step[1]; draw();
    };
    surface.onclick = e => {
      const shot = e.target.closest('.shot');
      if (!shot || (dragged && e.detail)) return;
      const media = document.createElement(shot.dataset.kind === 'video' ? 'video' : 'img');
      media.src = shot.dataset.src;
      if (media instanceof HTMLVideoElement) media.controls = true;
      else media.alt = shot.innerText.trim();
      dialog.querySelector('.media').replaceChildren(media);
      dialog.querySelector('h3').replaceChildren(shot.querySelector('.caption').cloneNode(true));
      dialog.querySelector('.description').replaceChildren(shot.querySelector('template').content.cloneNode(true));
      dialog.showModal();
    };
    dialog.onclose = () => dialog.querySelector('.media').replaceChildren();
    dialog.onclick = e => {
      if (e.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) dialog.close();
    };
  }
}
customElements.define('design-canvas', DesignCanvas);
