import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FindingsSchema } from '../components'

const t = initTRPC.create()

export const getfindingsRouter = t.router({
  getGetfindingsScanId: t.procedure
    .input(v.object({ scanId: v.pipe(v.number(), v.integer()) }))
    .output(FindingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
