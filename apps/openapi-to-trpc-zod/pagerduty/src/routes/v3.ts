import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AuditRecordResponseSchemaSchema,
  CreateScheduleRequestSchema,
  CustomShiftSchema,
  EventAssignmentStrategySchema,
  EventResponseSchema,
  EventSchema,
  OverrideShiftSchema,
  RotationResponseSchema,
  RotationSchema,
  ScheduleResponseSchema,
  ShiftMemberSchema,
  V3ScheduleReferenceSchema,
  ZonedDateTimeSchema,
} from '../components'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3Schedules: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).default(25).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        query: z.string().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
        'team_ids[]': z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        user_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        schedules: z.array(V3ScheduleReferenceSchema),
        limit: z
          .int()
          .meta({ examples: [100] })
          .exactOptional(),
        offset: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        more: z
          .boolean()
          .meta({
            description: 'Whether additional results exist beyond this page',
            examples: [false],
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3Schedules: t.procedure
    .input(CreateScheduleRequestSchema)
    .output(ScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SchedulesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        time_zone: z.string().exactOptional(),
        overflow: z.boolean().default(false).exactOptional(),
        'include[]': z.array(z.enum(['final_schedule', 'users'])).exactOptional(),
      }),
    )
    .output(ScheduleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3SchedulesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        schedule: z
          .object({
            name: z
              .string()
              .min(1)
              .max(255)
              .meta({ examples: ['Updated Schedule Name'] })
              .exactOptional(),
            time_zone: z.string().meta({ examples: ['America/Los_Angeles'] }),
            description: z
              .string()
              .max(1024)
              .meta({ examples: ['Updated description'] })
              .exactOptional(),
            teams: z
              .array(z.object({ id: z.string(), type: z.literal('team_reference') }))
              .meta({ description: 'Teams to associate with this schedule' })
              .exactOptional(),
          })
          .meta({
            description:
              '`time_zone` is required. `name` and `description` are\noptional; an omitted field keeps its current value.\n',
          }),
      }),
    )
    .output(ScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3SchedulesId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV3SchedulesIdAuditRecords: t.procedure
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
  getV3SchedulesIdCustomShifts: t.procedure
    .input(
      z.object({
        id: z.string(),
        since: z.iso.datetime({ offset: true }),
        until: z.iso.datetime({ offset: true }),
        time_zone: z.string().exactOptional(),
        overflow: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.object({ custom_shifts: z.array(CustomShiftSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3SchedulesIdCustomShifts: t.procedure
    .input(
      z.object({
        id: z.string(),
        custom_shifts: z
          .array(
            z.object({
              type: z.literal('custom_shift'),
              start_time: z.iso.datetime({ offset: true }),
              end_time: z.iso.datetime({ offset: true }),
              assignments: z
                .array(z.object({ type: z.literal('shift_assignment'), member: ShiftMemberSchema }))
                .length(1),
            }),
          )
          .min(1),
      }),
    )
    .output(z.object({ custom_shifts: z.array(CustomShiftSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SchedulesIdCustomShiftsCustomShiftId: t.procedure
    .input(z.object({ id: z.string(), custom_shift_id: z.string() }))
    .output(z.object({ custom_shift: CustomShiftSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3SchedulesIdCustomShiftsCustomShiftId: t.procedure
    .input(
      z.object({
        id: z.string(),
        custom_shift_id: z.string(),
        custom_shift: z
          .object({
            type: z.literal('custom_shift'),
            start_time: z.iso.datetime({ offset: true }),
            end_time: z.iso.datetime({ offset: true }),
            assignments: z
              .array(z.object({ type: z.literal('shift_assignment'), member: ShiftMemberSchema }))
              .length(1),
          })
          .meta({
            description:
              'The request replaces the full custom shift. Send every required\nfield, even the fields that do not change.\n\nIf the shift has already started,\nonly `end_time` can be modified.\n',
          }),
      }),
    )
    .output(z.object({ custom_shift: CustomShiftSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3SchedulesIdCustomShiftsCustomShiftId: t.procedure
    .input(z.object({ id: z.string(), custom_shift_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SchedulesIdOverrides: t.procedure
    .input(
      z.object({
        id: z.string(),
        since: z.iso.datetime({ offset: true }),
        until: z.iso.datetime({ offset: true }),
        time_zone: z.string().exactOptional(),
        overflow: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.object({ overrides: z.array(OverrideShiftSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3SchedulesIdOverrides: t.procedure
    .input(
      z.object({
        id: z.string(),
        overrides: z
          .array(
            z.object({
              type: z.literal('override_shift').meta({ description: 'Optional.' }).exactOptional(),
              rotation_id: z
                .string()
                .meta({ description: 'Mutually exclusive with custom_shift_id' })
                .exactOptional(),
              custom_shift_id: z
                .string()
                .meta({ description: 'Mutually exclusive with rotation_id' })
                .exactOptional(),
              start_time: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'Must be within one year from now. A value in the past is set\nto the current time.\n',
                }),
              end_time: z.iso.datetime({ offset: true }),
              overridden_member: ShiftMemberSchema,
              overriding_member: ShiftMemberSchema,
            }),
          )
          .min(1),
      }),
    )
    .output(z.object({ overrides: z.array(OverrideShiftSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SchedulesIdOverridesOverrideId: t.procedure
    .input(z.object({ id: z.string(), override_id: z.string() }))
    .output(z.object({ override: OverrideShiftSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3SchedulesIdOverridesOverrideId: t.procedure
    .input(
      z.object({
        id: z.string(),
        override_id: z.string(),
        override: z.object({
          type: z.literal('override_shift'),
          start_time: z.iso.datetime({ offset: true }),
          end_time: z.iso.datetime({ offset: true }),
          overridden_member: ShiftMemberSchema.exactOptional(),
          overriding_member: ShiftMemberSchema,
        }),
      }),
    )
    .output(z.object({ override: OverrideShiftSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3SchedulesIdOverridesOverrideId: t.procedure
    .input(z.object({ id: z.string(), override_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SchedulesIdRotations: t.procedure
    .input(
      z.object({
        id: z.string(),
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(
      z.object({
        rotations: z.array(RotationSchema),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        more: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3SchedulesIdRotations: t.procedure
    .input(
      z.object({
        id: z.string(),
        body: z
          .object({})
          .meta({ description: 'Empty body — rotations carry no configuration at creation time' }),
      }),
    )
    .output(RotationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SchedulesIdRotationsRotationId: t.procedure
    .input(z.object({ id: z.string(), rotation_id: z.string() }))
    .output(RotationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3SchedulesIdRotationsRotationId: t.procedure
    .input(z.object({ id: z.string(), rotation_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SchedulesIdRotationsRotationIdEvents: t.procedure
    .input(
      z.object({
        id: z.string(),
        rotation_id: z.string(),
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(
      z.object({
        events: z.array(EventSchema),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        more: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3SchedulesIdRotationsRotationIdEvents: t.procedure
    .input(
      z.object({
        id: z.string(),
        rotation_id: z.string(),
        event: z.object({
          name: z.string().max(255),
          start_time: ZonedDateTimeSchema,
          end_time: ZonedDateTimeSchema,
          effective_since: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'When this event starts producing shifts. Values in the past are\nclamped to the current time. Can be at most 12 months in the\nfuture.\n',
            }),
          effective_until: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({
              description: 'When this event stops producing shifts. Omit or null for indefinite.',
            })
            .exactOptional(),
          recurrence: z
            .array(z.string())
            .meta({
              description:
                'RFC 5545 recurrence rules. Must be an array containing exactly\none RRULE, zero or more EXDATE, and zero or more RDATE.\n\nThe RRULE can repeat at most once per hour.\n\n**UI editor constraints:** The shift-based schedule editor can\nonly load an event when the RRULE satisfies all of the following:\n1. A `FREQ` parameter is present.\n2. `FREQ` is one of `WEEKLY`, `DAILY`, `MONTHLY`, or `HOURLY`.\n3. All `BYDAY` values are standard two-letter day codes\n   (`MO`, `TU`, `WE`, `TH`, `FR`, `SA`, `SU`).\n\nEvents that violate any condition display a\n"can\'t be edited in the UI" modal and must be managed via the API.\n',
            }),
          assignment_strategy: EventAssignmentStrategySchema,
        }),
      }),
    )
    .output(EventResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SchedulesIdRotationsRotationIdEventsEventId: t.procedure
    .input(z.object({ id: z.string(), rotation_id: z.string(), event_id: z.string() }))
    .output(EventResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3SchedulesIdRotationsRotationIdEventsEventId: t.procedure
    .input(
      z.object({
        id: z.string(),
        rotation_id: z.string(),
        event_id: z.string(),
        event: z.object({
          name: z.string().max(255),
          start_time: ZonedDateTimeSchema,
          end_time: ZonedDateTimeSchema,
          effective_since: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Can be at most 12 months in the future.\n' }),
          effective_until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
          recurrence: z
            .array(z.string())
            .meta({
              description:
                'RFC 5545 recurrence rules. Must be an array containing exactly\none RRULE, zero or more EXDATE, and zero or more RDATE.\n\nThe RRULE can repeat at most once per hour.\n\n**UI editor constraints:** The shift-based schedule editor can\nonly load an event when the RRULE satisfies all of the following:\n1. A `FREQ` parameter is present.\n2. `FREQ` is one of `WEEKLY`, `DAILY`, `MONTHLY`, or `HOURLY`.\n3. All `BYDAY` values are standard two-letter day codes\n   (`MO`, `TU`, `WE`, `TH`, `FR`, `SA`, `SU`).\n\nEvents that violate any condition display a\n"can\'t be edited in the UI" modal and must be managed via the API.\n',
            }),
          assignment_strategy: EventAssignmentStrategySchema,
        }),
      }),
    )
    .output(EventResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3SchedulesIdRotationsRotationIdEventsEventId: t.procedure
    .input(z.object({ id: z.string(), rotation_id: z.string(), event_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
