import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ClusterRemoteInfoClusterRemoteInfoSchema,
  CommonStringOrStringArraySchema,
} from '../components'

const t = initTRPC.create()

export const remoteRouter = t.router({
  getRemoteInfo: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.record(v.string(), ClusterRemoteInfoClusterRemoteInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
