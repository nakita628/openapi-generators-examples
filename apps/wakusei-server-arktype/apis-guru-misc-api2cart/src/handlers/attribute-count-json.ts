import { os } from '@orpc/server'
import { type } from 'arktype'

export const getAttributeCountJson = os
  .route({
    method: 'GET',
    path: '/attribute.count.json',
    tags: ['attribute'],
    description: 'Get attributes count',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'type?': type('string'),
      'store_id?': type('string'),
      'lang_id?': type('string'),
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
  .output(
    type({
      'result?': type({ 'attributes_count?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
