import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const websocketRouter = t.router({
  getWebsocketAttach: t.procedure
    .input(z.object({ endpointId: z.int(), nodeName: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebsocketExec: t.procedure
    .input(z.object({ endpointId: z.int(), nodeName: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebsocketKubernetesShell: t.procedure.input(z.object({ endpointId: z.int() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWebsocketPod: t.procedure
    .input(
      z.object({
        endpointId: z.int(),
        namespace: z.string(),
        podName: z.string(),
        containerName: z.string(),
        command: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
