import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CommonStringOrStringArraySchema,
  CommonTaskIdSchema,
  TasksCommonTaskListResponseBaseSchema,
} from '../components'

const t = initTRPC.create()

export const deleteByQueryRouter = t.router({
  postDeleteByQueryTaskIdRethrottle: t.procedure
    .input(
      z.object({
        task_id: CommonTaskIdSchema,
        requests_per_second: z.float32().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(TasksCommonTaskListResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
