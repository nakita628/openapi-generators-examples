import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ClusterRemoteInfoClusterRemoteInfoSchema } from '../components'

const t = initTRPC.create()

export const remoteRouter = t.router({
  getRemoteInfo: t.procedure
    .output(v.record(v.string(), ClusterRemoteInfoClusterRemoteInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
