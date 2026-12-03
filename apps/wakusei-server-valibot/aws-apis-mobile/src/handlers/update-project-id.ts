import { os } from '@orpc/server'
import * as v from 'valibot'
import { UpdateProjectResultSchema } from '../components'

export const postUpdateProjectId = os
  .route({
    method: 'POST',
    path: '/update#projectId',
    description: ' Update an existing project. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      projectId: v.pipe(v.string(), v.description(' Unique project identifier. ')),
      contents: v.optional(v.pipe(v.string(), v.description(' Binary file data. '))),
    }),
  )
  .output(UpdateProjectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
