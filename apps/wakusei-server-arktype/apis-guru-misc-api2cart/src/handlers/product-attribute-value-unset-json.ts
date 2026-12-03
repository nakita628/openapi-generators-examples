import { os } from '@orpc/server'
import { type } from 'arktype'

export const postProductAttributeValueUnsetJson = os
  .route({
    method: 'POST',
    path: '/product.attribute.value.unset.json',
    tags: ['product'],
    description: 'Removes attribute value for a product.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      product_id: type('string'),
      attribute_id: type('string'),
      'store_id?': type('string'),
      'include_default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'reindex?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'clear_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'result?': type({ 'success?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
