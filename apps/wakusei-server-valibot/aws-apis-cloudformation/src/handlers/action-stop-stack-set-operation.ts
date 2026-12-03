import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionStopStackSetOperation = os
  .route({
    method: 'GET',
    path: '/#Action=StopStackSetOperation',
    description:
      'Stops an in-progress operation on a stack set and its associated stack instances. StackSets will cancel all the unstarted stack instance deployments and wait for those are in-progress to complete.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      StackSetName: v.string(),
      OperationId: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
      Action: v.literal('StopStackSetOperation'),
      Version: v.literal('2010-05-15'),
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
  .input(v.object({ Action: v.literal('StopStackSetOperation'), Version: v.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
