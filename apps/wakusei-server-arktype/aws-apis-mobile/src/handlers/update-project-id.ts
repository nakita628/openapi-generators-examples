import { os } from '@orpc/server'
import { type } from 'arktype'
import { UpdateProjectResultSchema } from '../components'

export const postUpdateProjectId = os
  .route({
    method: 'POST',
    path: '/update#projectId',
    description: ' Update an existing project. ',
    successDescription: 'Success',
  })
  .input(
    type({
      projectId: type('string').describe(' Unique project identifier. '),
      'contents?': type('string').describe(' Binary file data. '),
    }),
  )
  .output(UpdateProjectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
