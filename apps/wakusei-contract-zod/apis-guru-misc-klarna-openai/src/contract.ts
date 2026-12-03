import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        q: z.string(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        budget: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(ProductResponseSchema),
}
