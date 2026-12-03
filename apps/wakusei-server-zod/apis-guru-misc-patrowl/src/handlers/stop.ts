import { os } from '@orpc/server'
import * as z from 'zod'
import { ApiResponseSchema } from '../components'

export const getStopScanId = os
  .route({
    method: 'GET',
    path: '/stop/{scanId}',
    tags: ['patrowl-engine'],
    summary: 'Stop a scan',
    description: 'Stop a scan identified by id.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      scanId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
