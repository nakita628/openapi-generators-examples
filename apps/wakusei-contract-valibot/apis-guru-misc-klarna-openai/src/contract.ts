import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { ProductResponseSchema } from './components'

export const contract = {
  getPublicOpenaiV0Products: oc
    .route({
      method: 'GET',
      path: '/public/openai/v0/products',
      tags: ['open-ai-product-endpoint'],
      summary: 'API for fetching Klarna product information',
      successDescription: 'Products found',
    })
    .input(
      v.object({
        q: v.string(),
        size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        budget: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(ProductResponseSchema),
}
