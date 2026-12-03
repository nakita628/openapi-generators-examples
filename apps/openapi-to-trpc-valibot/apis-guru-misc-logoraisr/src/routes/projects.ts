import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ project_number: v.string() }))
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
