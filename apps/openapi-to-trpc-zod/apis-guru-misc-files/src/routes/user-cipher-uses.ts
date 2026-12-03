import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UserCipherUseEntitySchema } from '../components'

const t = initTRPC.create()

export const userCipherUsesRouter = t.router({
  getUserCipherUses: t.procedure
    .input(
      z.object({
        user_id: z.int32().exactOptional(),
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
      }),
    )
    .output(z.array(UserCipherUseEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
