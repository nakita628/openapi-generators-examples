import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  JobCompactSchema,
  ProjectTemplateCompactSchema,
  ProjectTemplateInstantiateProjectRequestSchema,
  ProjectTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const projectTemplatesRouter = t.router({
  getProjectTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          opt_fields: v.array(v.string()),
          workspace: v.string(),
          team: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.string(),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(ProjectTemplateCompactSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectTemplatesProjectTemplateGid: t.procedure
    .input(
      v.object({
        project_template_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
      }),
    )
    .output(v.partial(v.object({ data: ProjectTemplateResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectTemplatesProjectTemplateGidInstantiateProject: t.procedure
    .input(
      v.object({
        project_template_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(ProjectTemplateInstantiateProjectRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: JobCompactSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
