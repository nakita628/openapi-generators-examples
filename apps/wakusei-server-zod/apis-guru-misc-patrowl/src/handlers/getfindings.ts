import { os } from '@orpc/server'
import * as z from 'zod'
import { FindingsSchema } from '../components'

export const getGetfindingsScanId = os
  .route({
    method: 'GET',
    path: '/getfindings/{scanId}',
    tags: ['patrowl-engine'],
    summary: 'Get findings on finished scans',
    description: 'Get findings on finished scans.',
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
  .output(FindingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
