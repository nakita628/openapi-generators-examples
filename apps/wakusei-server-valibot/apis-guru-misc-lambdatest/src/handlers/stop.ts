import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ test_id: v.string() }))
  .output(StopScreenshotSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
