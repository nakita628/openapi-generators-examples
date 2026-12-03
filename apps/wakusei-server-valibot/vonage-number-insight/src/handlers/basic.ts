import { os } from '@orpc/server'
import * as v from 'valibot'
import { NiResponseJsonBasicSchema } from '../components'

export const getBasicFormat = os
  .route({
    method: 'GET',
    path: '/basic/{format}',
    summary: 'Basic Number Insight',
    description:
      'Provides [basic number insight](/number-insight/overview#basic-standard-and-advanced-apis) information about a number.\n\nNote that this endpoint also supports `POST` requests.\n',
  })
  .input(
    v.object({
      format: v.picklist(['json', 'xml']),
      number: v.pipe(v.string(), v.regex(/^[0-9-+\(\)\s]*$/)),
      country: v.optional(v.pipe(v.string(), v.regex(/[A-Z]{2}/))),
    }),
  )
  .output(NiResponseJsonBasicSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
