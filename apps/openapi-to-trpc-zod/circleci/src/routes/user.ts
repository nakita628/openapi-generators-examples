import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const userRouter = t.router({
  getUserId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(
      z.object({
        avatar_url: z.string().meta({ description: "URL to the user's avatar on the VCS" }),
        id: z.uuid().meta({ description: 'The unique ID of the user.' }),
        login: z.string().meta({ description: 'The login information for the user on the VCS.' }),
        name: z.string().meta({ description: 'The name of the user.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
