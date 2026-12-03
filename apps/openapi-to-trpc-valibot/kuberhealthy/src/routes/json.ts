import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StateSchema } from '../components'

const t = initTRPC.create()

export const jsonRouter = t.router({
  getJson: t.procedure
    .input(v.partial(v.object({ namespace: v.string() })))
    .output(StateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
