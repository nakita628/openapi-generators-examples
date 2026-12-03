import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProjectModelPostSchema } from '../components'

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjects: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postProjects: t.procedure.input(ProjectModelPostSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProjectsProjectId: t.procedure.input(z.object({ project_id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteProjectsProjectId: t.procedure.input(z.object({ project_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchProjectsProjectId: t.procedure
    .input(
      z.object({
        project_id: z.string(),
        default_document_type: z
          .string()
          .meta({ description: 'This format is chosen as fallback' })
          .exactOptional(),
        default_format: z
          .string()
          .meta({ description: 'This format is chosen as fallback' })
          .exactOptional(),
        formats: z
          .array(z.string().meta({ description: 'format IDs' }))
          .min(1)
          .exactOptional(),
        name: z.string().exactOptional(),
        split_into_sections: z.boolean().exactOptional(),
        sub_page_splitting: z.boolean().exactOptional(),
        timeout: z
          .int()
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
