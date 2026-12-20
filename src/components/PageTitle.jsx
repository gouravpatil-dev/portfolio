import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { projects } from '../data/portfolio'

const SITE_NAME = 'Gourav Patil'
const DEFAULT_TITLE = `${SITE_NAME} | CS student & full-stack developer`
const DEFAULT_DESCRIPTION =
  'Gourav Patil is a Computer Science student at COEP Technological University in Pune, building full-stack web apps, AI tools and MCP servers.'

const pages = {
  '/': { title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION },
  '/about': { title: 'About', description: 'About Gourav Patil: a Computer Science student at COEP Technological University who likes tracing the whole path of a problem.' },
  '/projects': { title: 'Projects', description: 'Projects by Gourav Patil, each with the problem, approach, features and lessons learned.' },
  '/skills': { title: 'Skills & stack', description: 'Languages, frameworks and tools in Gourav Patil’s stack.' },
  '/experience': { title: 'Experience', description: 'Gourav Patil’s education and experience so far.' },
  '/contact': { title: 'Contact', description: 'Get in touch with Gourav Patil about internships, collaborations or projects.' },
}

function metaFor(pathname) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  if (pages[path]) return pages[path]

  const match = path.match(/^\/projects\/([^/]+)$/)
  if (match) {
    const project = projects.find((item) => item.slug === match[1])
    if (project) return { title: project.title, description: project.summary }
  }

  return { title: 'Page not found', description: DEFAULT_DESCRIPTION }
}

export default function PageTitle() {
  const { pathname } = useLocation()

  useEffect(() => {
    const { title, description } = metaFor(pathname)
    document.title = title === DEFAULT_TITLE ? title : `${title} | ${SITE_NAME}`
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [pathname])

  return null
}
