import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UserSchemaSchema } from '../components'

const t = initTRPC.create()

export const inviteRouter = t.router({
  postInvite: t.procedure
    .input(z.object({ email: z.string(), data: z.object({}).exactOptional() }))
    .output(UserSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
