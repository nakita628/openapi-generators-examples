import { os } from '@orpc/server'
import { type } from 'arktype'
import { ResultResponseSchema } from '../components'

export const getResultsResultFileId = os
  .route({
    method: 'GET',
    path: '/results/{result_file_id}/',
    tags: ['results'],
    summary: 'Get the result from image processing',
    description: 'This GET-Method returns the URL where the result can downloaded from.',
  })
  .input(type({ result_file_id: type('string') }))
  .output(ResultResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
