import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionRemoveUserFromGroup = os
  .route({
    method: 'GET',
    path: '/#Action=RemoveUserFromGroup',
    description: 'Removes the specified user from the specified group.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      GroupName: v.pipe(
        v.string(),
        v.regex(/[\w+=,.@-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      UserName: v.pipe(
        v.string(),
        v.regex(/[\w+=,.@-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      Action: v.literal('RemoveUserFromGroup'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRemoveUserFromGroup = os
  .route({
    method: 'POST',
    path: '/#Action=RemoveUserFromGroup',
    description: 'Removes the specified user from the specified group.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('RemoveUserFromGroup'), Version: v.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
