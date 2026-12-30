document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest('[data-youtube]');
  if (!button) return;
  const wrapper = button.closest('[data-youtube-wrapper]');
  if (!wrapper) return;
  const iframe = document.createElement('iframe');
  iframe.className = 'h-full w-full';
  iframe.title = button.getAttribute('aria-label') || 'YouTube video';
  iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(button.dataset.youtube || '')}?autoplay=1`;
  iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
  iframe.allowFullscreen = true;
  wrapper.replaceChildren(iframe);
});
