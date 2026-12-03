import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjects = os
  .route({
    method: 'POST',
    path: '/projects',
    description: ' Creates an AWS Mobile Hub project. ',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectId = os
  .route({
    method: 'DELETE',
    path: '/projects/{projectId}',
    description: ' Delets a project in AWS Mobile Hub. ',
    successDescription: 'Success',
  })
  .input(z.object({ projectId: z.string().meta({ description: ' Unique project identifier. ' }) }))
  .output(DeleteProjectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
