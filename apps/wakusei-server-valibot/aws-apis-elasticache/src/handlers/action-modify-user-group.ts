import { os } from '@orpc/server'
import * as v from 'valibot'
import { UserIdSchema } from '../components'

export const getActionModifyUserGroup = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyUserGroup',
    description: 'Changes the list of users that belong to the user group.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      UserGroupId: v.string(),
      UserIdsToAdd: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(UserIdSchema),
          v.minLength(1),
        ),
      ),
      UserIdsToRemove: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(UserIdSchema),
          v.minLength(1),
        ),
      ),
      Action: v.literal('ModifyUserGroup'),
      Version: v.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyUserGroup = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyUserGroup',
    description: 'Changes the list of users that belong to the user group.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('ModifyUserGroup'), Version: v.literal('2015-02-02') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
