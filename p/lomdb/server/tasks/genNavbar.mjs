import fs from 'fs'

// Matches <lom-navbar ...><nn-caja ...>...</nn-caja></lom-navbar>
const NAVBAR_BLOCK =
  /(<lom-navbar\b[^>]*>\s*)<nn-caja\b[\s\S]*<\/nn-caja>(\s*<\/lom-navbar>)/

export default function () {
  const htmlFiles = [
    '3d-chart',
    'about',
    'age',
    'artifacts',
    'avians',
    'back-accesories',
    'budget',
    'calendar',
    'changelog',
    'design',
    'gaps',
    'guardians',
    'index',
    'leaderboard',
    'merges-blocks',
    'merges',
    'mount-calculator',
    'mounts',
    'normalizer',
    'pals',
    'parking-decorations',
    'players-duplication',
    'players',
    'ring-calculator',
    'star-array',
    'team',
    'timeline',
  ]

  htmlFiles.forEach(htmlFile => {
    // files
    const INSERT_FILE = './server/html/navbar.html'
    const SOURCE_FILE = `./${htmlFile}.html`

    // read files
    const html = fs.readFileSync(SOURCE_FILE, 'utf8')
    const navbar = fs
      .readFileSync(INSERT_FILE, 'utf8')
      .trim()

    // replace navbar: the <nn-caja> block inside <lom-navbar>
    if (!NAVBAR_BLOCK.test(html)) {
      throw new Error(`Navbar not found in ${SOURCE_FILE}`)
    }

    // a function keeps any "$" in the navbar literal
    const output = html.replace(
      NAVBAR_BLOCK,
      (_, open, close) => open + navbar + close
    )

    // save file
    fs.writeFileSync(SOURCE_FILE, output)
  })

  console.log('✔ Navbar replaced')
}
