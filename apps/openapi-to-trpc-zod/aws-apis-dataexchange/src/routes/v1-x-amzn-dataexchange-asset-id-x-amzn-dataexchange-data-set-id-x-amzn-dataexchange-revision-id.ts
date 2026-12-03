import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SendApiAssetResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const v1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionIdRouter =
  t.router({
    postV1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionId: t.procedure
      .input(
        z.object({
          QueryStringParameters: z.record(z.string(), StringSchema).exactOptional(),
          Body: z.string().meta({ description: 'The request body.' }).exactOptional(),
          'x-amzn-dataexchange-header-': z
            .record(z.string(), StringSchema)
            .meta({
              description:
                'Any header value prefixed with x-amzn-dataexchange-header- will have that stripped before sending the Asset API request. Use this when you want to override a header that AWS Data Exchange uses. Alternatively, you can use the header without a prefix to the HTTP request.',
            })
            .exactOptional(),
        }),
      )
      .output(SendApiAssetResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
