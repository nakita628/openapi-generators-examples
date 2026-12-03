import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateProjectResultSchema,
  DeleteProjectResultSchema,
  ListProjectsResultSchema,
} from '../components'

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: ' Maximum number of records to list in a single response. ',
            }),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListProjectsResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ description: ' Name of the project. ' }),
          ),
          region: Schema.optionalKey(
            Schema.String.annotate({
              description:
                ' Default region to use for AWS resource creation in the AWS Mobile Hub project. ',
            }),
          ),
          snapshotId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                ' Unique identifier for the exported snapshot of the project configuration. This snapshot identifier is included in the share URL. ',
            }),
          ),
          contents: Schema.optionalKey(
            Schema.String.annotate({ description: ' Binary file data. ' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateProjectResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.annotate({ description: ' Unique project identifier. ' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteProjectResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
