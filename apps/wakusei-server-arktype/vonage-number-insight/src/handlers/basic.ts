import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      format: type("'json' | 'xml'"),
      number: type('string').and(/^[0-9-+\(\)\s]*$/),
      'country?': type('string').and(/[A-Z]{2}/),
    }),
  )
  .output(NiResponseJsonBasicSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
