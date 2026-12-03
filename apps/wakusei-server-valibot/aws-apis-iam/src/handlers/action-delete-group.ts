import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteGroup',
    description:
      'Deletes the specified IAM group. The group must not contain any users or have any attached policies.',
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
      Action: v.literal('DeleteGroup'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteGroup = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteGroup',
    description:
      'Deletes the specified IAM group. The group must not contain any users or have any attached policies.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeleteGroup'), Version: v.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
