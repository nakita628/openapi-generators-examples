import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetOffersResponseSchema, ProductSchema } from '../components'

export const getProductsSearch = os
  .route({
    method: 'GET',
    path: '/products/search',
    tags: ['products'],
    description: 'Gets the requested product.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'pqlQuery?': type('string'),
    }),
  )
  .output(GetOffersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsProductId = os
  .route({
    method: 'GET',
    path: '/products/{productId}',
    tags: ['products'],
    description: 'Gets the requested product by id.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      productId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
    }),
  )
  .output(ProductSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
