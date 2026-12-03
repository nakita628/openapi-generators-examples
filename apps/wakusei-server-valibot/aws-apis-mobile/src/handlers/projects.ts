import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateProjectResultSchema,
  DeleteProjectResultSchema,
  ListProjectsResultSchema,
} from '../components'

export const getProjects = os
  .route({
    method: 'GET',
    path: '/projects',
    description: ' Lists projects in AWS Mobile Hub. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(' Maximum number of records to list in a single response. '),
        ),
      ),
      nextToken: v.optional(
        v.pipe(
          v.string(),
          v.description(
            ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
          ),
        ),
      ),
    }),
  )
  .output(ListProjectsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjects = os
  .route({
    method: 'POST',
    path: '/projects',
    description: ' Creates an AWS Mobile Hub project. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      name: v.optional(v.pipe(v.string(), v.description(' Name of the project. '))),
      region: v.optional(
        v.pipe(
          v.string(),
          v.description(
            ' Default region to use for AWS resource creation in the AWS Mobile Hub project. ',
          ),
        ),
      ),
      snapshotId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            ' Unique identifier for the exported snapshot of the project configuration. This snapshot identifier is included in the share URL. ',
          ),
        ),
      ),
      contents: v.optional(v.pipe(v.string(), v.description(' Binary file data. '))),
    }),
  )
  .output(CreateProjectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectId = os
  .route({
    method: 'DELETE',
    path: '/projects/{projectId}',
    description: ' Delets a project in AWS Mobile Hub. ',
    successDescription: 'Success',
  })
  .input(v.object({ projectId: v.pipe(v.string(), v.description(' Unique project identifier. ')) }))
  .output(DeleteProjectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
