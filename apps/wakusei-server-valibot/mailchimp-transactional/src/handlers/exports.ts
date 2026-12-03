import { os } from '@orpc/server'
import {
  ExportSchema,
  ExportsActivityRequestSchema,
  ExportsAllowlistRequestSchema,
  ExportsInfoRequestSchema,
  ExportsListRequestSchema,
  ExportsListResponseSchema,
  ExportsRejectsRequestSchema,
  ExportsWhitelistRequestSchema,
} from '../components'

export const postExportsInfo = os
  .route({
    method: 'POST',
    path: '/exports/info',
    tags: ['Exports'],
    summary: 'Get export job information',
    description:
      'Returns information about an export job including status and download URL when complete.',
    successDescription: 'Success',
  })
  .input(ExportsInfoRequestSchema)
  .output(ExportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExportsList = os
  .route({
    method: 'POST',
    path: '/exports/list',
    tags: ['Exports'],
    summary: 'List export jobs',
    description: 'Returns a list of all export jobs for the account.',
    successDescription: 'Success',
  })
  .input(ExportsListRequestSchema)
  .output(ExportsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExportsRejects = os
  .route({
    method: 'POST',
    path: '/exports/rejects',
    tags: ['Exports'],
    summary: 'Export rejection blacklist',
    description:
      'Begins an export of your rejection blacklist. The blacklist will be exported to a zip archive containing a single file named rejects.csv.',
    successDescription: 'Success',
  })
  .input(ExportsRejectsRequestSchema)
  .output(ExportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExportsWhitelist = os
  .route({
    method: 'POST',
    path: '/exports/whitelist',
    tags: ['Exports'],
    summary: 'Export rejection allowlist (legacy)',
    description:
      'Begins an export of your rejection allowlist. The allowlist will be exported to a zip archive containing a single file named allowlist.csv.',
    successDescription: 'Success',
  })
  .input(ExportsWhitelistRequestSchema)
  .output(ExportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExportsAllowlist = os
  .route({
    method: 'POST',
    path: '/exports/allowlist',
    tags: ['Exports'],
    summary: 'Export rejection allowlist',
    description:
      'Begins an export of your rejection allowlist. The allowlist will be exported to a zip archive containing a single file named allowlist.csv.',
    successDescription: 'Success',
  })
  .input(ExportsAllowlistRequestSchema)
  .output(ExportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExportsActivity = os
  .route({
    method: 'POST',
    path: '/exports/activity',
    tags: ['Exports'],
    summary: 'Export activity history',
    description:
      'Begins an export of your activity history. The activity will be exported to a zip archive containing a single file named activity.csv with message details and custom metadata fields.',
    successDescription: 'Success',
  })
  .input(ExportsActivityRequestSchema)
  .output(ExportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
