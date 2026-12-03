import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ShuttleJobScheduleCreateRequestSchema,
  ShuttleJobScheduleSchema,
  ShuttleJobScheduleTriggerSchema,
  ShuttleJobSchedulesSchema,
} from '../components'

const t = initTRPC.create()

export const shuttleJobSchedulesRouter = t.router({
  getShuttleJobSchedules: t.procedure
    .input(
      z.object({
        job_id: z.string(),
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
      }),
    )
    .output(ShuttleJobSchedulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttleJobSchedules: t.procedure
    .input(ShuttleJobScheduleCreateRequestSchema)
    .output(ShuttleJobScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShuttleJobSchedulesShuttleJobScheduleId: t.procedure
    .input(z.object({ shuttle_job_schedule_id: z.string() }))
    .output(ShuttleJobScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShuttleJobSchedulesShuttleJobScheduleId: t.procedure
    .input(
      z.object({
        shuttle_job_schedule_id: z.string(),
        state: z
          .enum(['enabled', 'paused'])
          .meta({ description: 'Whether the schedule is active.', examples: ['paused'] })
          .exactOptional(),
        run_mode: z
          .enum(['transfer', 'simulation', 'analysis'])
          .meta({
            description:
              'The kind of run the schedule starts. `scan` is not a valid schedule\nrun mode.',
            examples: ['simulation'],
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({
            description: 'An optional human-readable description of the schedule.',
            examples: ['Nightly finance share replay.'],
          })
          .exactOptional(),
        trigger: ShuttleJobScheduleTriggerSchema.exactOptional(),
      }),
    )
    .output(ShuttleJobScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShuttleJobSchedulesShuttleJobScheduleId: t.procedure
    .input(z.object({ shuttle_job_schedule_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
