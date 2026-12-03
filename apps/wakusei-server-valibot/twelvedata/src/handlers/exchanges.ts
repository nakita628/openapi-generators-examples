import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      type: v.optional(TypeEnumSchema),
      name: v.optional(v.string()),
      code: v.optional(v.string()),
      country: v.optional(v.string()),
      format: v.optional(FormatEnumSchema),
      delimiter: v.optional(v.optional(v.string(), ';')),
      show_plan: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(GetExchanges200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
