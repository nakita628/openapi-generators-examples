import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SignedTokenRequestSchema, TokenDetailsSchema, TokenRequestSchema } from '../components'

const t = initTRPC.create()

export const keysRouter = t.router({
  postKeysKeyNameRequestToken: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
        keyName: v.string(),
        body: v.union([TokenRequestSchema, SignedTokenRequestSchema]),
      }),
    )
    .output(TokenDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
