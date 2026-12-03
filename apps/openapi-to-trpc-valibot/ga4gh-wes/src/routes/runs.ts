import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  RunIdSchema,
  RunListResponseSchema,
  RunLogSchema,
  RunStatusSchema,
  TaskListResponseSchema,
  TaskLogSchema,
} from '../components'

const t = initTRPC.create()

export const runsRouter = t.router({
  getRuns: t.procedure
    .input(
      v.partial(
        v.object({
          page_size: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          page_token: v.string(),
        }),
      ),
    )
    .output(RunListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRuns: t.procedure.output(RunIdSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRunsRunId: t.procedure
    .input(v.object({ run_id: v.string() }))
    .output(RunLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRunsRunIdStatus: t.procedure
    .input(v.object({ run_id: v.string() }))
    .output(RunStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRunsRunIdTasks: t.procedure
    .input(
      v.object({
        run_id: v.string(),
        page_size: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        page_token: v.optional(v.string()),
      }),
    )
    .output(TaskListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRunsRunIdTasksTaskId: t.procedure
    .input(v.object({ run_id: v.string(), task_id: v.string() }))
    .output(TaskLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRunsRunIdCancel: t.procedure
    .input(v.object({ run_id: v.string() }))
    .output(RunIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
