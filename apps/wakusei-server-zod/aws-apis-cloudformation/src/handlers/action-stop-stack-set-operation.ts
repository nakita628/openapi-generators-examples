import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionStopStackSetOperation = os
  .route({
    method: 'GET',
    path: '/#Action=StopStackSetOperation',
    description:
      'Stops an in-progress operation on a stack set and its associated stack instances. StackSets will cancel all the unstarted stack instance deployments and wait for those are in-progress to complete.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      StackSetName: z.string(),
      OperationId: z
        .string()
        .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .min(1)
        .max(128),
      CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
      Action: z.literal('StopStackSetOperation'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionStopStackSetOperation = os
  .route({
    method: 'POST',
    path: '/#Action=StopStackSetOperation',
    description:
      'Stops an in-progress operation on a stack set and its associated stack instances. StackSets will cancel all the unstarted stack instance deployments and wait for those are in-progress to complete.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('StopStackSetOperation'), Version: z.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
