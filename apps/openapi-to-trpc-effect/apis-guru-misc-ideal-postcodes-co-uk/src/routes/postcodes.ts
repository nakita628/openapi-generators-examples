import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ApiKeyParamSchema,
  FilterParamSchema,
  PafPostcodeSchema,
  PageParamSchema,
  PostcodeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const postcodesRouter = t.router({
  getPostcodesPostcode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          postcode: PafPostcodeSchema,
          api_key: Schema.optionalKey(ApiKeyParamSchema),
          filter: Schema.optionalKey(FilterParamSchema),
          page: Schema.optionalKey(PageParamSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PostcodeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
