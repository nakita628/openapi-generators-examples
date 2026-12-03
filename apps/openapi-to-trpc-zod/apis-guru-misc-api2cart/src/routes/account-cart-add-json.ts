import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccountCartAddSchema } from '../components'

const t = initTRPC.create()

export const accountCartAddJsonRouter = t.router({
  postAccountCartAddJson: t.procedure
    .input(AccountCartAddSchema)
    .output(
      z.object({
        result: z.object({ store_key: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
