import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EmptyResponseSchema,
  ProjectBriefRequestSchema,
  ProjectBriefResponseSchema,
} from '../components'

const t = initTRPC.create()

export const projectBriefsRouter = t.router({
  getProjectBriefsProjectBriefGid: t.procedure
    .input(
      v.object({
        project_brief_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'html_text',
              'permalink_url',
              'project',
              'project.name',
              'project.resource_subtype',
              'text',
              'title',
            ]),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ProjectBriefResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectBriefsProjectBriefGid: t.procedure
    .input(
      v.object({
        project_brief_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'html_text',
              'permalink_url',
              'project',
              'project.name',
              'project.resource_subtype',
              'text',
              'title',
            ]),
          ),
        ),
        data: v.optional(ProjectBriefRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: ProjectBriefResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectBriefsProjectBriefGid: t.procedure
    .input(v.object({ project_brief_gid: v.string(), opt_pretty: v.optional(v.boolean()) }))
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
