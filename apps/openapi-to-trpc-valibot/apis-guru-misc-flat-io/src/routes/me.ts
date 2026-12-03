import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UserDetailsSchema } from '../components'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure
    .input(v.object({ onlyId: v.optional(v.boolean(), false) }))
    .output(UserDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
