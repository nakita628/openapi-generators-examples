import { os } from '@orpc/server'
import * as z from 'zod'
import { ResultResponseSchema } from '../components'

export const getResultsResultFileId = os
  .route({
    method: 'GET',
    path: '/results/{result_file_id}/',
    tags: ['results'],
    summary: 'Get the result from image processing',
    description: 'This GET-Method returns the URL where the result can downloaded from.',
  })
  .input(z.object({ result_file_id: z.string() }))
  .output(ResultResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
