import { initTRPC, TRPCError } from '@trpc/server'
import { ProjectsSchema } from '../components'

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjects: t.procedure.output(ProjectsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
