import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BelegSchema } from '../components'

const t = initTRPC.create()

export const belegeRouter = t.router({
  getBelegeBelegUuid: t.procedure
    .input(v.object({ belegUuid: v.string() }))
    .output(BelegSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
