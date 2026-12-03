import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CmsAuditLoggingExportSettingsSchema,
  CollectionResponsePublicAuditLogSchema,
} from '../components'

export const getCmsAuditLogs202609 = os
  .route({
    method: 'GET',
    path: '/cms/audit-logs/2026-09',
    tags: ['Basic'],
    summary: 'Retrieve logs',
    description:
      'Retrieve audit logs for the CMS in your HubSpot account. This endpoint allows you to filter logs by user, event type, object type, and object ID. It supports pagination and sorting, making it easier to navigate through large sets of log data. Use this endpoint to monitor changes and activities within your CMS.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'after?': type('string'),
      'before?': type('string'),
      'eventType?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'objectId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'objectType?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'userId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(CollectionResponsePublicAuditLogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCmsAuditLogs202609Export = os
  .route({
    method: 'POST',
    path: '/cms/audit-logs/2026-09/export',
    tags: ['Advanced'],
    summary: 'Export Logs',
    description:
      'Export CMS audit logs based on specified settings. This endpoint allows users to export logs in various formats such as XLS, XLSX, or CSV. The request requires specifying details like the email, portal ID, and recipient user IDs. This is useful for auditing and monitoring changes within the CMS.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(CmsAuditLoggingExportSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
