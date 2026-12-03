import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PolicySchema, ShareSchema } from '../components'

const t = initTRPC.create()

export const sharesCreateRouter = t.router({
  postSharesCreate: t.procedure
    .input(z.xor([z.any(), z.any()]))
    .output(
      z.object({
        data: ShareSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
