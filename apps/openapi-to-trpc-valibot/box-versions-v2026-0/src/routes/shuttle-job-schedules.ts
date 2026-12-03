import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        job_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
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
    .input(v.object({ shuttle_job_schedule_id: v.string() }))
    .output(ShuttleJobScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShuttleJobSchedulesShuttleJobScheduleId: t.procedure
    .input(
      v.object({
        shuttle_job_schedule_id: v.string(),
        state: v.optional(
          v.pipe(
            v.picklist(['enabled', 'paused']),
            v.description('Whether the schedule is active.'),
            v.metadata({ examples: ['paused'] }),
          ),
        ),
        run_mode: v.optional(
          v.pipe(
            v.picklist(['transfer', 'simulation', 'analysis']),
            v.description(
              'The kind of run the schedule starts. `scan` is not a valid schedule\nrun mode.',
            ),
            v.metadata({ examples: ['simulation'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('An optional human-readable description of the schedule.'),
            v.metadata({ examples: ['Nightly finance share replay.'] }),
          ),
        ),
        trigger: v.optional(ShuttleJobScheduleTriggerSchema),
      }),
    )
    .output(ShuttleJobScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShuttleJobSchedulesShuttleJobScheduleId: t.procedure
    .input(v.object({ shuttle_job_schedule_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
