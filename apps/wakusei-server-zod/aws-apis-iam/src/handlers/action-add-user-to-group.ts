import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionAddUserToGroup = os
  .route({
    method: 'GET',
    path: '/#Action=AddUserToGroup',
    description: 'Adds the specified user to the specified group.',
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
      Action: z.literal('AddUserToGroup'),
      Version: z.literal('2010-05-08'),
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
  .input(z.object({ Action: z.literal('AddUserToGroup'), Version: z.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
