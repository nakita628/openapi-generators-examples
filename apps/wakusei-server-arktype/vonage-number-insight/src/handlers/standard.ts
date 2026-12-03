import { os } from '@orpc/server'
import { type } from 'arktype'
import { NiResponseJsonStandardSchema } from '../components'

export const getStandardFormat = os
  .route({
    method: 'GET',
    path: '/standard/{format}',
    summary: 'Standard Number Insight',
    description:
      'Provides [standard number insight](/number-insight/overview#basic-standard-and-advanced-apis) information about a number.\n\nNote that this endpoint also supports `POST` requests.\n',
  })
  .input(
    type({
      format: type("'json' | 'xml'"),
      number: type('string').and(/^[0-9-+\(\)\s]*$/),
      'country?': type('string').and(/[A-Z]{2}/),
      'cnam?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(NiResponseJsonStandardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
