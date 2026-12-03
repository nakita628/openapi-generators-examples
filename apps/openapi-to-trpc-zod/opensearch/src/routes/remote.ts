import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ClusterRemoteInfoClusterRemoteInfoSchema,
  CommonStringOrStringArraySchema,
} from '../components'

const t = initTRPC.create()

export const remoteRouter = t.router({
  getRemoteInfo: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), ClusterRemoteInfoClusterRemoteInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
