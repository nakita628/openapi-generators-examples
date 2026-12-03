import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProjectRequestSchema, ProjectResponseSchema, ProjectSchema } from '../components'

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjects: t.procedure.output(ProjectSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postProjects: t.procedure
    .input(ProjectRequestSchema)
    .output(ProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectNumber: t.procedure
    .input(z.object({ project_number: z.string() }))
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
