import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateProjectResultSchema,
  DeleteProjectResultSchema,
  ListProjectsResultSchema,
} from '../components'

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjects: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(' Maximum number of records to list in a single response. '),
          ),
          nextToken: v.pipe(
            v.string(),
            v.description(
              ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
            ),
          ),
        }),
      ),
    )
    .output(ListProjectsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjects: t.procedure
    .input(
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description(' Name of the project. ')),
          region: v.pipe(
            v.string(),
            v.description(
              ' Default region to use for AWS resource creation in the AWS Mobile Hub project. ',
            ),
          ),
          snapshotId: v.pipe(
            v.string(),
            v.description(
              ' Unique identifier for the exported snapshot of the project configuration. This snapshot identifier is included in the share URL. ',
            ),
          ),
          contents: v.pipe(v.string(), v.description(' Binary file data. ')),
        }),
      ),
    )
    .output(CreateProjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectId: t.procedure
    .input(
      v.object({ projectId: v.pipe(v.string(), v.description(' Unique project identifier. ')) }),
    )
    .output(DeleteProjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
