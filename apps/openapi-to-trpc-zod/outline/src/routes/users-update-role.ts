import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PolicySchema, UserRoleSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const usersUpdateRoleRouter = t.router({
  postUsersUpdateRole: t.procedure
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Unique identifier for the user.' }),
        role: UserRoleSchema,
      }),
    )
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
