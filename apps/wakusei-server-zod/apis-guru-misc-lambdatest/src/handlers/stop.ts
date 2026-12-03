import { os } from '@orpc/server'
import * as z from 'zod'
import { StopScreenshotSuccessSchema } from '../components'

export const putStopTestId = os
  .route({
    method: 'PUT',
    path: '/stop/{test_id}',
    tags: ['Stop Screenshot Test'],
    summary: 'Stop specified screenshot test',
    description: 'Stop specified screenshot test',
    successDescription: 'successful operation',
  })
  .input(z.object({ test_id: z.string() }))
  .output(StopScreenshotSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
