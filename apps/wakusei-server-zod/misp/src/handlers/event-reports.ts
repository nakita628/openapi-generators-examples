import { os } from '@orpc/server'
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

export const getEventReportsViewEventReportId = os
  .route({
    method: 'GET',
    path: '/eventReports/view/{eventReportId}',
    tags: ['Event Report'],
    summary: 'Get event report by ID',
    successDescription: 'An Event Report',
  })
  .input(z.object({ eventReportId: z.union([EventReportIdSchema, UUIDSchema]) }))
  .output(z.object({ EventReport: EventReportSchema.exactOptional() }))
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
    z.object({
      eventId: z.union([EventIdSchema, UUIDSchema]),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventReportsEditEventReportId = os
  .route({
    method: 'POST',
    path: '/eventReports/edit/{eventReportId}',
    tags: ['Event Report'],
    summary: 'Edit Event Report',
    successDescription: 'An Event Report',
  })
  .input(z.object({ eventReportId: z.union([EventReportIdSchema, UUIDSchema]) }))
  .output(z.object({ EventReport: EventReportSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventReportsDeleteEventReportId = os
  .route({
    method: 'POST',
    path: '/eventReports/delete/{eventReportId}',
    tags: ['Event Report'],
    summary: 'Delete Event Report',
    successDescription: 'Delete event report response',
  })
  .input(z.object({ eventReportId: z.union([EventReportIdSchema, UUIDSchema]) }))
  .output(
    z.object({
      saved: z
        .boolean()
        .meta({ description: '`true` if the event was successfully deleted, `false` if it failed' })
        .exactOptional(),
      success: z
        .boolean()
        .nullable()
        .meta({ description: '`true` if the event was successfully deleted, `false` if it failed' })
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
    z.object({
      eventReportId: z.union([EventReportIdSchema, UUIDSchema]),
      hardDelete: z.enum(['0', '1']),
    }),
  )
  .output(
    z.object({
      saved: z
        .boolean()
        .meta({ description: '`true` if the event was successfully deleted, `false` if it failed' })
        .exactOptional(),
      success: z
        .boolean()
        .nullable()
        .meta({ description: '`true` if the event was successfully deleted, `false` if it failed' })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventReportsRestoreEventReportId = os
  .route({
    method: 'POST',
    path: '/eventReports/restore/{eventReportId}',
    tags: ['Event Report'],
    summary: 'Restore Event Report',
    successDescription: 'Restore Event Report response',
  })
  .input(z.object({ eventReportId: z.union([EventReportIdSchema, UUIDSchema]) }))
  .output(
    z.object({
      saved: z
        .boolean()
        .meta({ description: '`true` if the event was successfully deleted, `false` if it failed' })
        .exactOptional(),
      success: z
        .boolean()
        .nullable()
        .meta({ description: '`true` if the event was successfully deleted, `false` if it failed' })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventReportsIndex = os
  .route({
    method: 'GET',
    path: '/eventReports/index',
    tags: ['Event Report'],
    summary: 'Get event reports',
    successDescription: 'Get a list of Event Report',
  })
  .output(z.array(z.object({ EventReport: EventReportSchema.exactOptional() })))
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
    z.object({
      eventId: z.union([EventIdSchema, UUIDSchema]),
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
          description: '`true` if the event report was successfully created, `false` if it failed',
        })
        .exactOptional(),
      success: z
        .boolean()
        .nullable()
        .meta({
          description: '`true` if the event report was successfully created, `false` if it failed',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
