import { os } from '@orpc/server'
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

export const getEventReportsViewEventReportId = os
  .route({
    method: 'GET',
    path: '/eventReports/view/{eventReportId}',
    tags: ['Event Report'],
    summary: 'Get event report by ID',
    successDescription: 'An Event Report',
  })
  .input(v.object({ eventReportId: v.union([EventReportIdSchema, UUIDSchema]) }))
  .output(v.partial(v.object({ EventReport: EventReportSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventReportsAddEventId = os
  .route({
    method: 'POST',
    path: '/eventReports/add/{eventId}',
    tags: ['Event Report'],
    summary: 'Add Event Report',
    successDescription: 'An Event Report',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventReportsEditEventReportId = os
  .route({
    method: 'POST',
    path: '/eventReports/edit/{eventReportId}',
    tags: ['Event Report'],
    summary: 'Edit Event Report',
    successDescription: 'An Event Report',
  })
  .input(v.object({ eventReportId: v.union([EventReportIdSchema, UUIDSchema]) }))
  .output(v.partial(v.object({ EventReport: EventReportSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventReportsDeleteEventReportId = os
  .route({
    method: 'POST',
    path: '/eventReports/delete/{eventReportId}',
    tags: ['Event Report'],
    summary: 'Delete Event Report',
    successDescription: 'Delete event report response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventReportsDeleteEventReportIdHardDelete = os
  .route({
    method: 'POST',
    path: '/eventReports/delete/{eventReportId}/{hardDelete}',
    tags: ['Event Report'],
    summary: 'Hard Delete Event Report',
    successDescription: 'Delete event report response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventReportsRestoreEventReportId = os
  .route({
    method: 'POST',
    path: '/eventReports/restore/{eventReportId}',
    tags: ['Event Report'],
    summary: 'Restore Event Report',
    successDescription: 'Restore Event Report response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventReportsIndex = os
  .route({
    method: 'GET',
    path: '/eventReports/index',
    tags: ['Event Report'],
    summary: 'Get event reports',
    successDescription: 'Get a list of Event Report',
  })
  .output(v.array(v.partial(v.object({ EventReport: EventReportSchema }))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventReportsImportReportFromUrlEventId = os
  .route({
    method: 'POST',
    path: '/eventReports/importReportFromUrl/{eventId}',
    tags: ['Event Report'],
    summary: 'Import Report From URL',
    successDescription: 'Import from URL Event Report response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
