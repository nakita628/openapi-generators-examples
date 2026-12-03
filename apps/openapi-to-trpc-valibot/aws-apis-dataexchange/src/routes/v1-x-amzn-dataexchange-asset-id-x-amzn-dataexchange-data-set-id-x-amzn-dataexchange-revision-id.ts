import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SendApiAssetResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const v1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionIdRouter =
  t.router({
    postV1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionId: t.procedure
      .input(
        v.partial(
          v.object({
            QueryStringParameters: v.record(v.string(), StringSchema),
            Body: v.pipe(v.string(), v.description('The request body.')),
            'x-amzn-dataexchange-header-': v.pipe(
              v.record(v.string(), StringSchema),
              v.description(
                'Any header value prefixed with x-amzn-dataexchange-header- will have that stripped before sending the Asset API request. Use this when you want to override a header that AWS Data Exchange uses. Alternatively, you can use the header without a prefix to the HTTP request.',
              ),
            ),
          }),
        ),
      )
      .output(SendApiAssetResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
