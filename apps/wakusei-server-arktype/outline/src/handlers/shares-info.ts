import { os } from '@orpc/server'
import { type } from 'arktype'
import { PolicySchema, ShareSchema } from '../components'

export const postSharesInfo = os
  .route({
    method: 'POST',
    path: '/shares.info',
    tags: ['Shares'],
    summary: 'Retrieve a share object',
    description:
      'Retrieve the details of a share link by its unique identifier or by the associated document ID. Shares allow documents to be accessed publicly or by specific users.',
  })
  .input(
    type({
      'id?': type('string').describe(
        'Unique identifier for the share. Either the UUID or the share slug is acceptable.',
      ),
      'documentId?': type('string.uuid').describe(
        'Unique identifier for a document. One of id or documentId must be provided.',
      ),
    }),
  )
  .output(type({ 'data?': ShareSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
