import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { Example113Schema } from '../components'

const t = initTRPC.create()

export const configuredNetworksRouter = t.router({
  getConfiguredNetworks: t.procedure.output(z.array(Example113Schema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
