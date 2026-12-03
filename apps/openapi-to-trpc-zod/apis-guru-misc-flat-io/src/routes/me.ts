import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UserDetailsSchema } from '../components'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure
    .input(z.object({ onlyId: z.boolean().default(false).exactOptional() }))
    .output(UserDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
