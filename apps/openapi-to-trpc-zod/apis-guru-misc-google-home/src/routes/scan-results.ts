import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { Example114Schema } from '../components'

const t = initTRPC.create()

export const scanResultsRouter = t.router({
  getScanResults: t.procedure.output(z.array(Example114Schema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
