// Every image inside src/assets/images is picked up here automatically.
// A missing file returns null, so the build does not break.
const images = import.meta.glob('./images/**/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
})

export const getImage = (path) => images[`./images/${path}`] ?? null
