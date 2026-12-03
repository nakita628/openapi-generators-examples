import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SendApiAssetResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const v1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionIdRouter =
  t.router({
    postV1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionId: t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            QueryStringParameters: Schema.optionalKey(Schema.Record(Schema.String, StringSchema)),
            Body: Schema.optionalKey(Schema.String.annotate({ description: 'The request body.' })),
            'x-amzn-dataexchange-header-': Schema.optionalKey(
              Schema.Record(Schema.String, StringSchema).annotate({
                description:
                  'Any header value prefixed with x-amzn-dataexchange-header- will have that stripped before sending the Asset API request. Use this when you want to override a header that AWS Data Exchange uses. Alternatively, you can use the header without a prefix to the HTTP request.',
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(SendApiAssetResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
