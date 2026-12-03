import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionRemoveUserFromGroup = os
  .route({
    method: 'GET',
    path: '/#Action=RemoveUserFromGroup',
    description: 'Removes the specified user from the specified group.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      GroupName: z
        .string()
        .regex(/[\w+=,.@-]+/)
        .min(1)
        .max(128),
      UserName: z
        .string()
        .regex(/[\w+=,.@-]+/)
        .min(1)
        .max(128),
      Action: z.literal('RemoveUserFromGroup'),
      Version: z.literal('2010-05-08'),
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
  .input(z.object({ Action: z.literal('RemoveUserFromGroup'), Version: z.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
