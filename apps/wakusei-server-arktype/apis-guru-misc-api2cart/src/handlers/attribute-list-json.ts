import { os } from '@orpc/server'
import { type } from 'arktype'
import { ModelResponseAttributeListSchema } from '../components'

export const getAttributeListJson = os
  .route({
    method: 'GET',
    path: '/attribute.list.json',
    tags: ['attribute'],
    description: 'Get attributes list',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'type?': type('string'),
      'attribute_ids?': type('string'),
      'store_id?': type('string'),
      'lang_id?': type('string'),
      'params?': type('string'),
      'exclude?': type('string'),
      'response_fields?': type('string'),
      'visible?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'system?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(ModelResponseAttributeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
