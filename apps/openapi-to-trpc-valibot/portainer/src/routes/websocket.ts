import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const websocketRouter = t.router({
  getWebsocketAttach: t.procedure
    .input(
      v.object({ endpointId: v.pipe(v.number(), v.integer()), nodeName: v.optional(v.string()) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebsocketExec: t.procedure
    .input(
      v.object({ endpointId: v.pipe(v.number(), v.integer()), nodeName: v.optional(v.string()) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebsocketKubernetesShell: t.procedure
    .input(v.object({ endpointId: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebsocketPod: t.procedure
    .input(
      v.object({
        endpointId: v.pipe(v.number(), v.integer()),
        namespace: v.string(),
        podName: v.string(),
        containerName: v.string(),
        command: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
