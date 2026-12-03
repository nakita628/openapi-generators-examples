import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ eventReportId: type(EventReportIdSchema).or(UUIDSchema) }))
  .output(type({ 'EventReport?': EventReportSchema }))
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
    type({
      eventId: type(EventIdSchema).or(UUIDSchema),
      'uuid?': UUIDSchema,
      'event_id?': EventIdSchema,
      'name?': EventReportNameSchema,
      'content?': EventReportValueSchema,
      'distribution?': DistributionLevelIdSchema,
      'sharing_group_id?': SharingGroupIdSchema,
      'timestamp?': NullableTimestampSchema,
      'deleted?': SoftDeletedFlagSchema,
    }),
  )
  .output(type({ 'EventReport?': EventReportSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventReportsEditEventReportId = os
  .route({
    method: 'POST',
    path: '/eventReports/edit/{eventReportId}',
    tags: ['Event Report'],
    summary: 'Edit Event Report',
    successDescription: 'An Event Report',
  })
  .input(type({ eventReportId: type(EventReportIdSchema).or(UUIDSchema) }))
  .output(type({ 'EventReport?': EventReportSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventReportsDeleteEventReportId = os
  .route({
    method: 'POST',
    path: '/eventReports/delete/{eventReportId}',
    tags: ['Event Report'],
    summary: 'Delete Event Report',
    successDescription: 'Delete event report response',
  })
  .input(type({ eventReportId: type(EventReportIdSchema).or(UUIDSchema) }))
  .output(
    type({
      'saved?': type('boolean').describe(
        '`true` if the event was successfully deleted, `false` if it failed',
      ),
      'success?': type('boolean | null').describe(
        '`true` if the event was successfully deleted, `false` if it failed',
      ),
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
      'errors?': type('string | null').describe(
        'Only present if an error occurred when deleting the event',
      ),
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
    type({
      eventReportId: type(EventReportIdSchema).or(UUIDSchema),
      hardDelete: type("'0' | '1'"),
    }),
  )
  .output(
    type({
      'saved?': type('boolean').describe(
        '`true` if the event was successfully deleted, `false` if it failed',
      ),
      'success?': type('boolean | null').describe(
        '`true` if the event was successfully deleted, `false` if it failed',
      ),
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
      'errors?': type('string | null').describe(
        'Only present if an error occurred when deleting the event',
      ),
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
  .input(type({ eventReportId: type(EventReportIdSchema).or(UUIDSchema) }))
  .output(
    type({
      'saved?': type('boolean').describe(
        '`true` if the event was successfully deleted, `false` if it failed',
      ),
      'success?': type('boolean | null').describe(
        '`true` if the event was successfully deleted, `false` if it failed',
      ),
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
      'errors?': type('string | null').describe(
        'Only present if an error occurred when deleting the event',
      ),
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
  .output(type(type({ 'EventReport?': EventReportSchema })).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventReportsImportReportFromUrlEventId = os
  .route({
    method: 'POST',
    path: '/eventReports/importReportFromUrl/{eventId}',
    tags: ['Event Report'],
    summary: 'Import Report From URL',
    successDescription: 'Import from URL Event Report response',
  })
  .input(type({ eventId: type(EventIdSchema).or(UUIDSchema), 'url?': type('string') }))
  .output(
    type({
      'saved?': type('boolean').describe(
        '`true` if the event report was successfully created, `false` if it failed',
      ),
      'success?': type('boolean | null').describe(
        '`true` if the event report was successfully created, `false` if it failed',
      ),
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
      'errors?': type('string | null').describe(
        'Only present if an error occurred when deleting the event',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
