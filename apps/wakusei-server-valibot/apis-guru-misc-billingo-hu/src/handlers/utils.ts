import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(IdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
