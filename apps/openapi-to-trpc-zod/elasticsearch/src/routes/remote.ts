import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ClusterRemoteInfoClusterRemoteInfoSchema } from '../components'

const t = initTRPC.create()

export const remoteRouter = t.router({
  getRemoteInfo: t.procedure
    .output(z.record(z.string(), ClusterRemoteInfoClusterRemoteInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
