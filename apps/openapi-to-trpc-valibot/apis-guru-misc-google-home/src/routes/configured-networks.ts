import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { Example113Schema } from '../components'

const t = initTRPC.create()

export const configuredNetworksRouter = t.router({
  getConfiguredNetworks: t.procedure.output(v.array(Example113Schema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
