import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  PaginationSchema,
  PolicySchema,
  SortingSchema,
  UserFilterSchema,
  UserRoleSchema,
  UserSchema,
} from '../components'

export const postUsersList = os
  .route({
    method: 'POST',
    path: '/users.list',
    tags: ['Users'],
    summary: 'List all users',
    description: 'List and filter all the users in the workspace',
  })
  .input(
    v.intersect([
      PaginationSchema,
      SortingSchema,
      v.partial(
        v.object({
          query: v.pipe(v.string(), v.metadata({ examples: ['jane'] })),
          filters: v.pipe(
            v.array(UserFilterSchema),
            v.description(
              'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `emails`, `role` or `filter` parameters.',
            ),
          ),
          emails: v.pipe(
            v.array(v.string()),
            v.description(
              'Array of emails. Deprecated – prefer the `filters` parameter with an `email` field and the `in` operator.',
            ),
            v.metadata({
              examples: [['jane.crandall@mail.com', 'prudence.crandall@mail.com']],
              deprecated: true,
            }),
          ),
          filter: v.pipe(
            v.picklist(['all', 'invited', 'active', 'suspended']),
            v.description(
              'The status to filter by. Deprecated – prefer the `filters` parameter (for example filter on `suspendedAt` or `lastActiveAt`).',
            ),
            v.metadata({ deprecated: true }),
          ),
          role: v.pipe(
            UserRoleSchema,
            v.description(
              'The role to filter by. Deprecated – prefer the `filters` parameter with a `role` field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        }),
      ),
    ]),
  )
  .output(
    v.partial(
      v.object({
        data: v.array(UserSchema),
        policies: v.array(PolicySchema),
        pagination: PaginationSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
