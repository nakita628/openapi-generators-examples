import { os } from '@orpc/server'
import { type } from 'arktype'
import { FormatEnumSchema, GetExchanges200ResponseSchema, TypeEnumSchema } from '../components'

export const getExchanges = os
  .route({
    method: 'GET',
    path: '/exchanges',
    tags: ['reference_data'],
    summary: 'Exchanges',
    description:
      'The exchanges endpoint provides a comprehensive list of all available equity exchanges. It returns an array containing detailed information about each exchange, such as exchange code, name, country, and timezone. This data is updated daily.',
  })
  .input(
    type({
      'type?': TypeEnumSchema,
      'name?': type('string'),
      'code?': type('string'),
      'country?': type('string'),
      'format?': FormatEnumSchema,
      'delimiter?': type('string'),
      'show_plan?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(GetExchanges200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
