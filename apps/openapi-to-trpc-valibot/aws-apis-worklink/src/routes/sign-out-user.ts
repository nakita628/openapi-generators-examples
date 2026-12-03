import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SignOutUserResponseSchema } from '../components'

const t = initTRPC.create()

export const signOutUserRouter = t.router({
  postSignOutUser: t.procedure
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
        Username: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The name of the user.'),
        ),
      }),
    )
    .output(SignOutUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
