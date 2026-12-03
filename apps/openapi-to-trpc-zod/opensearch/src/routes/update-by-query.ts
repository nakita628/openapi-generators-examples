import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CommonErrorCauseSchema,
  CommonIdSchema,
  CommonStringOrStringArraySchema,
  CoreUpdateByQueryRethrottleUpdateByQueryRethrottleNodeSchema,
} from '../components'

const t = initTRPC.create()

export const updateByQueryRouter = t.router({
  postUpdateByQueryTaskIdRethrottle: t.procedure
    .input(
      z.object({
        task_id: CommonIdSchema,
        requests_per_second: z.float32().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        nodes: z.record(z.string(), CoreUpdateByQueryRethrottleUpdateByQueryRethrottleNodeSchema),
        node_failures: z.array(CommonErrorCauseSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
