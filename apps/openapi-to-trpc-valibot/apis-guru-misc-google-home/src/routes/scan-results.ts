import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { Example114Schema } from '../components'

const t = initTRPC.create()

export const scanResultsRouter = t.router({
  getScanResults: t.procedure.output(v.array(Example114Schema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
