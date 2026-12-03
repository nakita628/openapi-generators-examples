import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EmptyResponseSchema,
  ProjectBriefRequestSchema,
  ProjectBriefResponseSchema,
} from '../components'

const t = initTRPC.create()

export const projectBriefsRouter = t.router({
  getProjectBriefsProjectBriefGid: t.procedure
    .input(
      z.object({
        project_brief_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
              'html_text',
              'permalink_url',
              'project',
              'project.name',
              'project.resource_subtype',
              'text',
              'title',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectBriefResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectBriefsProjectBriefGid: t.procedure
    .input(
      z.object({
        project_brief_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
              'html_text',
              'permalink_url',
              'project',
              'project.name',
              'project.resource_subtype',
              'text',
              'title',
            ]),
          )
          .exactOptional(),
        data: ProjectBriefRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectBriefResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectBriefsProjectBriefGid: t.procedure
    .input(z.object({ project_brief_gid: z.string(), opt_pretty: z.boolean().exactOptional() }))
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
