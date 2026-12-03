import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateProjectResultSchema,
  DeleteProjectResultSchema,
  ListProjectsResultSchema,
} from '../components'

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjects: t.procedure
    .input(
      z.object({
        maxResults: z
          .int()
          .meta({ description: ' Maximum number of records to list in a single response. ' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
          })
          .exactOptional(),
      }),
    )
    .output(ListProjectsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjects: t.procedure
    .input(
      z.object({
        name: z.string().meta({ description: ' Name of the project. ' }).exactOptional(),
        region: z
          .string()
          .meta({
            description:
              ' Default region to use for AWS resource creation in the AWS Mobile Hub project. ',
          })
          .exactOptional(),
        snapshotId: z
          .string()
          .meta({
            description:
              ' Unique identifier for the exported snapshot of the project configuration. This snapshot identifier is included in the share URL. ',
          })
          .exactOptional(),
        contents: z.string().meta({ description: ' Binary file data. ' }).exactOptional(),
      }),
    )
    .output(CreateProjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectId: t.procedure
    .input(
      z.object({ projectId: z.string().meta({ description: ' Unique project identifier. ' }) }),
    )
    .output(DeleteProjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
