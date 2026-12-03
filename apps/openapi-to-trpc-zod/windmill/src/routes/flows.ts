import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OpenFlowSchema } from '../components'

const t = initTRPC.create()

export const flowsRouter = t.router({
  getFlowsHubList: t.procedure
    .output(
      z.object({
        flows: z
          .array(
            z.object({
              id: z.number(),
              flow_id: z.number(),
              summary: z.string(),
              apps: z.array(z.string()),
              approved: z.boolean(),
              votes: z.number(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsHubGetId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({ flow: OpenFlowSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
