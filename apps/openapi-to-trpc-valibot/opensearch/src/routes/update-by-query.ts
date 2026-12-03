import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        task_id: CommonIdSchema,
        requests_per_second: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.object({
        nodes: v.record(v.string(), CoreUpdateByQueryRethrottleUpdateByQueryRethrottleNodeSchema),
        node_failures: v.optional(v.array(CommonErrorCauseSchema)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
