import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProjectModelPostSchema } from '../components'

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjects: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postProjects: t.procedure.input(ProjectModelPostSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProjectsProjectId: t.procedure.input(v.object({ project_id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteProjectsProjectId: t.procedure.input(v.object({ project_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchProjectsProjectId: t.procedure
    .input(
      v.object({
        project_id: v.string(),
        default_document_type: v.optional(
          v.pipe(v.string(), v.description('This format is chosen as fallback')),
        ),
        default_format: v.optional(
          v.pipe(v.string(), v.description('This format is chosen as fallback')),
        ),
        formats: v.optional(
          v.pipe(v.array(v.pipe(v.string(), v.description('format IDs'))), v.minLength(1)),
        ),
        name: v.optional(v.string()),
        split_into_sections: v.optional(v.boolean()),
        sub_page_splitting: v.optional(v.boolean()),
        timeout: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
