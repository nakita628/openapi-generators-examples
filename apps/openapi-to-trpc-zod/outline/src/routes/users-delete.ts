import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const usersDeleteRouter = t.router({
  postUsersDelete: t.procedure
    .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the user.' }) }))
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
