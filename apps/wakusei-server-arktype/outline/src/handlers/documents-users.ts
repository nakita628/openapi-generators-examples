import { os } from '@orpc/server'
import { type } from 'arktype'
import { PaginationSchema, PolicySchema, UserSchema } from '../components'

export const postDocumentsUsers = os
  .route({
    method: 'POST',
    path: '/documents.users',
    tags: ['Documents'],
    summary: 'List document users',
    description:
      'All users with access to a document. To list only users with direct membership to the document use `documents.memberships`',
  })
  .input(
    type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'query?': type('string').describe('If set, will filter the results by user name.'),
      'userId?': type('string.uuid').describe(
        'If set, will filter the results to a specific user.',
      ),
    }),
  )
  .output(
    type({
      'data?': type(UserSchema).array(),
      'pagination?': PaginationSchema,
      'policies?': type(PolicySchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
