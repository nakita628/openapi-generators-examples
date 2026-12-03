import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SignOutUserResponseSchema } from '../components'

const t = initTRPC.create()

export const signOutUserRouter = t.router({
  postSignOutUser: t.procedure
    .input(
      z.object({
        FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
        Username: z.string().min(1).max(256).meta({ description: 'The name of the user.' }),
      }),
    )
    .output(SignOutUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
