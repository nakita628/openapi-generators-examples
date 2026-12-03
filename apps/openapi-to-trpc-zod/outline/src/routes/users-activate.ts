import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PolicySchema, UserSchema } from '../components'

const t = initTRPC.create()

export const usersActivateRouter = t.router({
  postUsersActivate: t.procedure
    .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the user.' }) }))
    .output(
      z.object({
        data: UserSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
