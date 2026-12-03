import { os } from '@orpc/server'
import { type } from 'arktype'

export const getBuscaautocomplete = os
  .route({
    method: 'GET',
    path: '/buscaautocomplete',
    tags: ['Autocomplete'],
    summary: 'Product Search Autocomplete',
    description:
      "Retrieves product's information related to the searched string.\r\n`{{searchString}} is the part of string the user is looking for.\r\nE.g.: `ref` | `refrig` | `refrigerator`",
  })
  .input(type({ productNameContains: type('string') }))
  .output(
    type({
      itemsReturned: type(
        type({
          criteria: type('string | null').describe('Item criteria.'),
          href: type('string').describe('Item URL.'),
          items: type({
            'imageUrl?': type('string').describe('Product image URL.'),
            'itemId?': type('string').describe('Item ID.'),
            'name?': type('string').describe('Product name.'),
            'nameComplete?': type('string').describe('Complete product name.'),
            'productId?': type('string').describe('Product ID.'),
          }).describe('Array of products.'),
          name: type('string').describe('Item name.'),
          thumb: type('string').describe('Item thumbnail.'),
          thumbUrl: type('string | null').describe('Item thumbnail URL.'),
        }),
      )
        .array()
        .describe('Autocomplete returned items.'),
    }).describe('The root schema comprises the entire JSON document.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
