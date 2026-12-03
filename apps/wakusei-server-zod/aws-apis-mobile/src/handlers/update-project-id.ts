import { os } from '@orpc/server'
import * as z from 'zod'
import { UpdateProjectResultSchema } from '../components'

export const postUpdateProjectId = os
  .route({
    method: 'POST',
    path: '/update#projectId',
    description: ' Update an existing project. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      projectId: z.string().meta({ description: ' Unique project identifier. ' }),
      contents: z.string().meta({ description: ' Binary file data. ' }).exactOptional(),
    }),
  )
  .output(UpdateProjectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
