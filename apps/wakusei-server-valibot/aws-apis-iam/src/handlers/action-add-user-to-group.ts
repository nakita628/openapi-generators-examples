import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionAddUserToGroup = os
  .route({
    method: 'GET',
    path: '/#Action=AddUserToGroup',
    description: 'Adds the specified user to the specified group.',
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
      Action: v.literal('AddUserToGroup'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAddUserToGroup = os
  .route({
    method: 'POST',
    path: '/#Action=AddUserToGroup',
    description: 'Adds the specified user to the specified group.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('AddUserToGroup'), Version: v.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
