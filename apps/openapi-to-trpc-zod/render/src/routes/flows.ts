import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FlowWithCursorSchema } from '../components'

const t = initTRPC.create()

export const flowsRouter = t.router({
  getFlows: t.procedure
    .input(
      z.object({
        ownerId: z.array(z.string()).exactOptional(),
        flowSlug: z.array(z.string()).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(FlowWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsFlowId: t.procedure
    .input(z.object({ flowId: z.string() }))
    .output(
      z.object({
        id: z.string().meta({ examples: ['flw-d0hp8fs9c44c73a6f1qg'] }),
        name: z.string(),
        createdAt: z.iso.datetime({ offset: true }),
        workflowId: z.string().exactOptional(),
        workflowVersionId: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
