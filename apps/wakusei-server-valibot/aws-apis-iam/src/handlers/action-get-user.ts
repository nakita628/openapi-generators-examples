import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionGetUser = os
  .route({
    method: 'GET',
    path: '/#Action=GetUser',
    description:
      "<p>Retrieves information about the specified IAM user, including the user's creation date, path, unique ID, and ARN.</p> <p>If you do not specify a user name, IAM determines the user name implicitly based on the Amazon Web Services access key ID used to sign the request to this operation.</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      UserName: v.optional(
        v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
      ),
      Action: v.literal('GetUser'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetUser = os
  .route({
    method: 'POST',
    path: '/#Action=GetUser',
    description:
      "<p>Retrieves information about the specified IAM user, including the user's creation date, path, unique ID, and ARN.</p> <p>If you do not specify a user name, IAM determines the user name implicitly based on the Amazon Web Services access key ID used to sign the request to this operation.</p>",
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('GetUser'), Version: v.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
