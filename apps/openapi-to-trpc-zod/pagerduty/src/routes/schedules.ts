import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AuditRecordResponseSchemaSchema,
  OverrideSchema,
  PaginationSchema,
  ScheduleSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const schedulesRouter = t.router({
  getSchedules: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
        query: z.string().exactOptional(),
        'include[]': z
          .enum(['schedule_layers', 'overrides_subschedule', 'final_schedule'])
          .exactOptional(),
        time_zone: z.string().exactOptional(),
        include_next_oncall_for_user: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        'team_ids[]': z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(z.intersection(PaginationSchema, z.object({ schedules: z.array(ScheduleSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSchedules: t.procedure
    .input(
      z.object({ overflow: z.boolean().default(false).exactOptional(), schedule: ScheduleSchema }),
    )
    .output(z.object({ schedule: ScheduleSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesId: t.procedure
    .input(
      z.object({
        time_zone: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        overflow: z.boolean().default(false).exactOptional(),
        include_next_oncall_for_user: z.string().exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ schedule: ScheduleSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSchedulesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        overflow: z.boolean().default(false).exactOptional(),
        schedule: ScheduleSchema,
      }),
    )
    .output(z.object({ schedule: ScheduleSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSchedulesId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSchedulesIdAuditRecords: t.procedure
    .input(
      z.object({
        id: z.string(),
        limit: z.int().exactOptional(),
        cursor: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(AuditRecordResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesIdOverrides: t.procedure
    .input(
      z.object({
        id: z.string(),
        since: z.iso.datetime({ offset: true }),
        until: z.iso.datetime({ offset: true }),
        editable: z.boolean().exactOptional(),
        overflow: z.boolean().exactOptional(),
      }),
    )
    .output(z.object({ overrides: z.array(OverrideSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSchedulesIdOverrides: t.procedure
    .input(z.object({ id: z.string(), overrides: z.array(OverrideSchema).exactOptional() }))
    .output(
      z
        .array(
          z.object({
            status: z
              .number()
              .meta({
                description:
                  'HTTP Status Code reflecting the result of creating this specific override, e.g. 201 for success, 400 for invalid parameters.',
              })
              .exactOptional(),
            errors: z
              .array(z.string())
              .meta({
                description:
                  'If present, an array of strings representing human-readable explanations for errors found.',
              })
              .exactOptional(),
            override: OverrideSchema,
          }),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: '' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSchedulesIdOverridesOverrideId: t.procedure
    .input(z.object({ id: z.string(), override_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesIdUsers: t.procedure
    .input(
      z.object({
        id: z.string(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.object({ users: z.array(UserSchema).meta({ readOnly: true }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSchedulesPreview: t.procedure
    .input(
      z.object({
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        overflow: z.boolean().default(false).exactOptional(),
        schedule: ScheduleSchema,
      }),
    )
    .output(z.object({ schedule: ScheduleSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
