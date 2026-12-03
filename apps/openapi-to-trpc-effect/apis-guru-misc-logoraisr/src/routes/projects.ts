import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ProjectRequestSchema, ProjectResponseSchema, ProjectSchema } from '../components'

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjects: t.procedure.output(Schema.toStandardSchemaV1(ProjectSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postProjects: t.procedure
    .input(Schema.toStandardSchemaV1(ProjectRequestSchema))
    .output(Schema.toStandardSchemaV1(ProjectResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectNumber: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project_number: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
