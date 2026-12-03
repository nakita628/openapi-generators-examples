import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ eventReportId: v.union([EventReportIdSchema, UUIDSchema]) }))
    .output(v.partial(v.object({ EventReport: EventReportSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventReportsAddEventId: t.procedure
    .input(
      v.object({
        eventId: v.union([EventIdSchema, UUIDSchema]),
        uuid: v.optional(UUIDSchema),
        event_id: v.optional(EventIdSchema),
        name: v.optional(EventReportNameSchema),
        content: v.optional(EventReportValueSchema),
        distribution: v.optional(DistributionLevelIdSchema),
        sharing_group_id: v.optional(SharingGroupIdSchema),
        timestamp: v.optional(NullableTimestampSchema),
        deleted: v.optional(SoftDeletedFlagSchema),
      }),
    )
    .output(v.partial(v.object({ EventReport: EventReportSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventReportsEditEventReportId: t.procedure
    .input(v.object({ eventReportId: v.union([EventReportIdSchema, UUIDSchema]) }))
    .output(v.partial(v.object({ EventReport: EventReportSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventReportsDeleteEventReportId: t.procedure
    .input(v.object({ eventReportId: v.union([EventReportIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          saved: v.pipe(
            v.boolean(),
            v.description('`true` if the event was successfully deleted, `false` if it failed'),
          ),
          success: v.pipe(
            v.nullable(v.boolean()),
            v.description('`true` if the event was successfully deleted, `false` if it failed'),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['Event report 1 soft deleted.'] })),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Event Report 1 could not be soft deleted. Reasons: Errors'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/eventReport/delete/1'] })),
          errors: v.pipe(
            v.nullable(v.string()),
            v.description('Only present if an error occurred when deleting the event'),
            v.metadata({ examples: ['Event Report was not deleted.'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventReportsDeleteEventReportIdHardDelete: t.procedure
    .input(
      v.object({
        eventReportId: v.union([EventReportIdSchema, UUIDSchema]),
        hardDelete: v.picklist(['0', '1']),
      }),
    )
    .output(
      v.partial(
        v.object({
          saved: v.pipe(
            v.boolean(),
            v.description('`true` if the event was successfully deleted, `false` if it failed'),
          ),
          success: v.pipe(
            v.nullable(v.boolean()),
            v.description('`true` if the event was successfully deleted, `false` if it failed'),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['Event report 1 soft deleted.'] })),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Event Report 1 could not be soft deleted. Reasons: Errors'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/eventReport/delete/1'] })),
          errors: v.pipe(
            v.nullable(v.string()),
            v.description('Only present if an error occurred when deleting the event'),
            v.metadata({ examples: ['Event Report was not deleted.'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventReportsRestoreEventReportId: t.procedure
    .input(v.object({ eventReportId: v.union([EventReportIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          saved: v.pipe(
            v.boolean(),
            v.description('`true` if the event was successfully deleted, `false` if it failed'),
          ),
          success: v.pipe(
            v.nullable(v.boolean()),
            v.description('`true` if the event was successfully deleted, `false` if it failed'),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['Event report 1 restored.'] })),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Event Report 1 could not be restored. Reasons: Errors'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/eventReport/restore/1'] })),
          errors: v.pipe(
            v.nullable(v.string()),
            v.description('Only present if an error occurred when deleting the event'),
            v.metadata({ examples: ['Event Report was not restored.'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventReportsIndex: t.procedure
    .output(v.array(v.partial(v.object({ EventReport: EventReportSchema }))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventReportsImportReportFromUrlEventId: t.procedure
    .input(
      v.object({
        eventId: v.union([EventIdSchema, UUIDSchema]),
        url: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['https://domain.example/blogpost/123.pdf'] })),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          saved: v.pipe(
            v.boolean(),
            v.description(
              '`true` if the event report was successfully created, `false` if it failed',
            ),
          ),
          success: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              '`true` if the event report was successfully created, `false` if it failed',
            ),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['Event report imported'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Report downloaded and created'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/eventReport/importReportFromUrl/1'] })),
          errors: v.pipe(
            v.nullable(v.string()),
            v.description('Only present if an error occurred when deleting the event'),
            v.metadata({
              examples: [
                'Could not fetch report from URL. Fetcher module not enabled or could not download the page',
              ],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
