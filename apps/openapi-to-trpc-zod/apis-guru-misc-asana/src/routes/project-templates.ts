import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        workspace: z.string().exactOptional(),
        team: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(ProjectTemplateCompactSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectTemplatesProjectTemplateGid: t.procedure
    .input(
      z.object({
        project_template_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectTemplateResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectTemplatesProjectTemplateGidInstantiateProject: t.procedure
    .input(
      z.object({
        project_template_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: ProjectTemplateInstantiateProjectRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: JobCompactSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
