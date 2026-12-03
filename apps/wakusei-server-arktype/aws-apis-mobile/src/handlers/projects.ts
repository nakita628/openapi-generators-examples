import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(' Maximum number of records to list in a single response. '),
      'nextToken?': type('string').describe(
        ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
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
    type({
      'name?': type('string').describe(' Name of the project. '),
      'region?': type('string').describe(
        ' Default region to use for AWS resource creation in the AWS Mobile Hub project. ',
      ),
      'snapshotId?': type('string').describe(
        ' Unique identifier for the exported snapshot of the project configuration. This snapshot identifier is included in the share URL. ',
      ),
      'contents?': type('string').describe(' Binary file data. '),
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
  .input(type({ projectId: type('string').describe(' Unique project identifier. ') }))
  .output(DeleteProjectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
