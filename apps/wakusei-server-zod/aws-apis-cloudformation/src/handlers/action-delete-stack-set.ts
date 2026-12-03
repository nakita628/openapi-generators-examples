import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteStackSet = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteStackSet',
    description:
      'Deletes a stack set. Before you can delete a stack set, all its member stack instances must be deleted. For more information about how to complete this, see <a>DeleteStackInstances</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      StackSetName: z.string(),
      CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
      Action: z.literal('DeleteStackSet'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteStackSet = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteStackSet',
    description:
      'Deletes a stack set. Before you can delete a stack set, all its member stack instances must be deleted. For more information about how to complete this, see <a>DeleteStackInstances</a>.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteStackSet'), Version: z.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
