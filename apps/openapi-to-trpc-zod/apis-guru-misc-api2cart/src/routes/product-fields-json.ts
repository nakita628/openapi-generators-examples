import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const productFieldsJsonRouter = t.router({
  getProductFieldsJson: t.procedure
    .output(
      z.object({
        result: z.object({}).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
