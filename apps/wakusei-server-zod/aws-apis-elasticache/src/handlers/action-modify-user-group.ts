import { os } from '@orpc/server'
import * as z from 'zod'
import { UserIdSchema } from '../components'

export const getActionModifyUserGroup = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyUserGroup',
    description: 'Changes the list of users that belong to the user group.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      UserGroupId: z.string(),
      UserIdsToAdd: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(UserIdSchema).min(1),
        )
        .exactOptional(),
      UserIdsToRemove: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(UserIdSchema).min(1),
        )
        .exactOptional(),
      Action: z.literal('ModifyUserGroup'),
      Version: z.literal('2015-02-02'),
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
  .input(z.object({ Action: z.literal('ModifyUserGroup'), Version: z.literal('2015-02-02') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
