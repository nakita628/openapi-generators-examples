import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CartConfigUpdateSchema } from '../components'

const t = initTRPC.create()

export const cartConfigUpdateJsonRouter = t.router({
  putCartConfigUpdateJson: t.procedure
    .input(CartConfigUpdateSchema)
    .output(
      z.object({
        result: z.object({}).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
