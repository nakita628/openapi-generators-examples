import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionGetUser = os
  .route({
    method: 'GET',
    path: '/#Action=GetUser',
    description:
      "<p>Retrieves information about the specified IAM user, including the user's creation date, path, unique ID, and ARN.</p> <p>If you do not specify a user name, IAM determines the user name implicitly based on the Amazon Web Services access key ID used to sign the request to this operation.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      UserName: z
        .string()
        .regex(/[\w+=,.@-]+/)
        .min(1)
        .max(128)
        .exactOptional(),
      Action: z.literal('GetUser'),
      Version: z.literal('2010-05-08'),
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
  .input(z.object({ Action: z.literal('GetUser'), Version: z.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
