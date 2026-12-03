import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DistributionLevelIdSchema,
  EventIdSchema,
  EventReportIdSchema,
  EventReportNameSchema,
  EventReportSchema,
  EventReportValueSchema,
  NullableTimestampSchema,
  SharingGroupIdSchema,
  SoftDeletedFlagSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const eventReportsRouter = t.router({
  getEventReportsViewEventReportId: t.procedure
    .input(z.object({ eventReportId: z.xor([EventReportIdSchema, UUIDSchema]) }))
    .output(z.object({ EventReport: EventReportSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventReportsAddEventId: t.procedure
    .input(
      z.object({
        eventId: z.xor([EventIdSchema, UUIDSchema]),
        uuid: UUIDSchema.exactOptional(),
        event_id: EventIdSchema.exactOptional(),
        name: EventReportNameSchema.exactOptional(),
        content: EventReportValueSchema.exactOptional(),
        distribution: DistributionLevelIdSchema.exactOptional(),
        sharing_group_id: SharingGroupIdSchema.exactOptional(),
        timestamp: NullableTimestampSchema.exactOptional(),
        deleted: SoftDeletedFlagSchema.exactOptional(),
      }),
    )
    .output(z.object({ EventReport: EventReportSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventReportsEditEventReportId: t.procedure
    .input(z.object({ eventReportId: z.xor([EventReportIdSchema, UUIDSchema]) }))
    .output(z.object({ EventReport: EventReportSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventReportsDeleteEventReportId: t.procedure
    .input(z.object({ eventReportId: z.xor([EventReportIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        saved: z
          .boolean()
          .meta({
            description: '`true` if the event was successfully deleted, `false` if it failed',
          })
          .exactOptional(),
        success: z
          .boolean()
          .nullable()
          .meta({
            description: '`true` if the event was successfully deleted, `false` if it failed',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Event report 1 soft deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Event Report 1 could not be soft deleted. Reasons: Errors'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/eventReport/delete/1'] })
          .exactOptional(),
        errors: z
          .string()
          .nullable()
          .meta({
            description: 'Only present if an error occurred when deleting the event',
            examples: ['Event Report was not deleted.'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventReportsDeleteEventReportIdHardDelete: t.procedure
    .input(
      z.object({
        eventReportId: z.xor([EventReportIdSchema, UUIDSchema]),
        hardDelete: z.enum(['0', '1']),
      }),
    )
    .output(
      z.object({
        saved: z
          .boolean()
          .meta({
            description: '`true` if the event was successfully deleted, `false` if it failed',
          })
          .exactOptional(),
        success: z
          .boolean()
          .nullable()
          .meta({
            description: '`true` if the event was successfully deleted, `false` if it failed',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Event report 1 soft deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Event Report 1 could not be soft deleted. Reasons: Errors'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/eventReport/delete/1'] })
          .exactOptional(),
        errors: z
          .string()
          .nullable()
          .meta({
            description: 'Only present if an error occurred when deleting the event',
            examples: ['Event Report was not deleted.'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventReportsRestoreEventReportId: t.procedure
    .input(z.object({ eventReportId: z.xor([EventReportIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        saved: z
          .boolean()
          .meta({
            description: '`true` if the event was successfully deleted, `false` if it failed',
          })
          .exactOptional(),
        success: z
          .boolean()
          .nullable()
          .meta({
            description: '`true` if the event was successfully deleted, `false` if it failed',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Event report 1 restored.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Event Report 1 could not be restored. Reasons: Errors'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/eventReport/restore/1'] })
          .exactOptional(),
        errors: z
          .string()
          .nullable()
          .meta({
            description: 'Only present if an error occurred when deleting the event',
            examples: ['Event Report was not restored.'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventReportsIndex: t.procedure
    .output(z.array(z.object({ EventReport: EventReportSchema.exactOptional() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventReportsImportReportFromUrlEventId: t.procedure
    .input(
      z.object({
        eventId: z.xor([EventIdSchema, UUIDSchema]),
        url: z
          .string()
          .meta({ examples: ['https://domain.example/blogpost/123.pdf'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        saved: z
          .boolean()
          .meta({
            description:
              '`true` if the event report was successfully created, `false` if it failed',
          })
          .exactOptional(),
        success: z
          .boolean()
          .nullable()
          .meta({
            description:
              '`true` if the event report was successfully created, `false` if it failed',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Event report imported'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Report downloaded and created'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/eventReport/importReportFromUrl/1'] })
          .exactOptional(),
        errors: z
          .string()
          .nullable()
          .meta({
            description: 'Only present if an error occurred when deleting the event',
            examples: [
              'Could not fetch report from URL. Fetcher module not enabled or could not download the page',
            ],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
