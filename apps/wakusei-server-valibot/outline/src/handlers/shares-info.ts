import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the share. Either the UUID or the share slug is acceptable.',
          ),
        ),
        documentId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'Unique identifier for a document. One of id or documentId must be provided.',
          ),
        ),
      }),
    ),
  )
  .output(v.partial(v.object({ data: ShareSchema, policies: v.array(PolicySchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
