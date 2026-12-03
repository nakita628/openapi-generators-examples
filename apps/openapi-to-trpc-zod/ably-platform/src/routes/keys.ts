import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SignedTokenRequestSchema, TokenDetailsSchema, TokenRequestSchema } from '../components'

const t = initTRPC.create()

export const keysRouter = t.router({
  postKeysKeyNameRequestToken: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
        keyName: z.string(),
        body: z.xor([TokenRequestSchema, SignedTokenRequestSchema]),
      }),
    )
    .output(TokenDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
