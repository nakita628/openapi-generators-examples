import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteGroup',
    description:
      'Deletes the specified IAM group. The group must not contain any users or have any attached policies.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      GroupName: z
        .string()
        .regex(/[\w+=,.@-]+/)
        .min(1)
        .max(128),
      Action: z.literal('DeleteGroup'),
      Version: z.literal('2010-05-08'),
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
  .input(z.object({ Action: z.literal('DeleteGroup'), Version: z.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
