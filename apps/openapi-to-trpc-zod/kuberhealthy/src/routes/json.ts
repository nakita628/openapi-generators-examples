import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StateSchema } from '../components'

const t = initTRPC.create()

export const jsonRouter = t.router({
  getJson: t.procedure
    .input(z.object({ namespace: z.string().exactOptional() }))
    .output(StateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
