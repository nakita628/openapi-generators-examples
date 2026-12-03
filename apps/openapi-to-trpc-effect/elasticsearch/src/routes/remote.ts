import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ClusterRemoteInfoClusterRemoteInfoSchema } from '../components'

const t = initTRPC.create()

export const remoteRouter = t.router({
  getRemoteInfo: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, ClusterRemoteInfoClusterRemoteInfoSchema),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
