import { initTRPC } from '@trpc/server'
import { projectsRouter } from './projects'
import { bundlesRouter } from './bundles'
import { projectProjectIdRouter } from './project-project-id'
import { exportsRouter } from './exports'
import { updateProjectIdRouter } from './update-project-id'

const t = initTRPC.create()

export const appRouter = t.router({
  projects: projectsRouter,
  bundles: bundlesRouter,
  projectProjectId: projectProjectIdRouter,
  exports: exportsRouter,
  updateProjectId: updateProjectIdRouter,
})
