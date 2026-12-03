import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UserSchemaSchema } from '../components'

const t = initTRPC.create()

export const inviteRouter = t.router({
  postInvite: t.procedure
    .input(v.object({ email: v.string(), data: v.optional(v.object({})) }))
    .output(UserSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
