import { initTRPC } from '@trpc/server'
import { bRouter } from './b'
import { channelsRouter } from './channels'
import { projectsRouter } from './projects'

const t = initTRPC.create()

export const appRouter = t.router({
  b: bRouter,
  channels: channelsRouter,
  projects: projectsRouter,
})
