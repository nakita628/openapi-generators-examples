import { os } from '@orpc/server'
import {
  StatementsDownloadRequestSchema,
  StatementsListRequestSchema,
  StatementsListResponseSchema,
  StatementsRefreshRequestSchema,
  StatementsRefreshResponseSchema,
} from '../components'

export const postStatementsList = os
  .route({
    method: 'POST',
    path: '/statements/list',
    tags: ['plaid'],
    summary: 'Retrieve a list of all statements associated with an Item.',
    description:
      'The `/statements/list` endpoint retrieves a list of all statements associated with an Item.',
  })
  .input(StatementsListRequestSchema)
  .output(StatementsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStatementsDownload = os
  .route({
    method: 'POST',
    path: '/statements/download',
    tags: ['plaid'],
    summary: 'Retrieve a single statement.',
    description:
      'The `/statements/download` endpoint retrieves a single statement PDF in binary format.  The response will contain a `Plaid-Content-Hash` header containing a SHA 256 checksum of the statement. This can be used to verify that the file being sent by Plaid is the same file that was downloaded to your system.',
  })
  .input(StatementsDownloadRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStatementsRefresh = os
  .route({
    method: 'POST',
    path: '/statements/refresh',
    tags: ['plaid'],
    summary: 'Refresh statements data.',
    description:
      '`/statements/refresh` initiates an on-demand extraction to fetch the statements for the provided dates.',
  })
  .input(StatementsRefreshRequestSchema)
  .output(StatementsRefreshResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
