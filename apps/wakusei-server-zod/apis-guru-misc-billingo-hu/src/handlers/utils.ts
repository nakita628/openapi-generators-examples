import { os } from '@orpc/server'
import * as z from 'zod'
import { IdSchema } from '../components'

export const getUtilsConvertLegacyIdId = os
  .route({
    method: 'GET',
    path: '/utils/convert-legacy-id/{id}',
    tags: ['Util'],
    summary: 'Convert legacy ID to v3 ID.',
    description: 'Retrieves the API v3 ID.',
    successDescription: 'Success response',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(IdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
