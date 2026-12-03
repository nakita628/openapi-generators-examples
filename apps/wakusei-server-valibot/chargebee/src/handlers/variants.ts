import { os } from '@orpc/server'
import * as v from 'valibot'
import { VariantSchema } from '../components'

export const getVariantsProductVariantId = os
  .route({
    method: 'GET',
    path: '/variants/{product-variant-id}',
    tags: ['variants'],
    summary: 'Retrieve a product variant',
    description: 'This API is used to retrieve a product variant using `variant_id`\n.\n',
  })
  .input(v.object({ 'product-variant-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        variant: v.pipe(VariantSchema, v.description('Resource object representing variant\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVariantsProductVariantId = os
  .route({
    method: 'POST',
    path: '/variants/{product-variant-id}',
    tags: ['variants'],
    summary: 'Update a product variant',
    description: 'This API is used to modify a product variant.\n',
  })
  .input(v.object({ 'product-variant-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        variant: v.pipe(VariantSchema, v.description('Resource object representing variant\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVariantsProductVariantIdDelete = os
  .route({
    method: 'POST',
    path: '/variants/{product-variant-id}/delete',
    tags: ['variants'],
    summary: 'Delete a product variant',
    description:
      'This API deletes a product variant and returns the delete attribute value as `true`\n. Deletion of a product variant is not allowed if there are `active`\nor `archived`\n`item_price_id`\nunder the variant. Once the variant is deleted, the `id`\nand `name`\nof the product variant can be reused.\n',
  })
  .input(v.object({ 'product-variant-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        variant: v.pipe(VariantSchema, v.description('Resource object representing variant\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
