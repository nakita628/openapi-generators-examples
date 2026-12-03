import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        page_size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(RunListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRuns: t.procedure.output(RunIdSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRunsRunId: t.procedure
    .input(z.object({ run_id: z.string() }))
    .output(RunLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRunsRunIdStatus: t.procedure
    .input(z.object({ run_id: z.string() }))
    .output(RunStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRunsRunIdTasks: t.procedure
    .input(
      z.object({
        run_id: z.string(),
        page_size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(TaskListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRunsRunIdTasksTaskId: t.procedure
    .input(z.object({ run_id: z.string(), task_id: z.string() }))
    .output(TaskLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRunsRunIdCancel: t.procedure
    .input(z.object({ run_id: z.string() }))
    .output(RunIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
