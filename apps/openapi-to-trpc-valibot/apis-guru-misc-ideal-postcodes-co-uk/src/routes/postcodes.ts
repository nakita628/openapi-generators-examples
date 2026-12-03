import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        postcode: PafPostcodeSchema,
        api_key: v.optional(ApiKeyParamSchema),
        filter: v.optional(FilterParamSchema),
        page: v.optional(PageParamSchema),
      }),
    )
    .output(PostcodeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
