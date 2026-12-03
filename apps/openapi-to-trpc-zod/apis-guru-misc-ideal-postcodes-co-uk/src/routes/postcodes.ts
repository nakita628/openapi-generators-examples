import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        postcode: PafPostcodeSchema,
        api_key: ApiKeyParamSchema.exactOptional(),
        filter: FilterParamSchema.exactOptional(),
        page: PageParamSchema.exactOptional(),
      }),
    )
    .output(PostcodeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
