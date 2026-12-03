import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionGetServiceLinkedRoleDeletionStatus = os
  .route({
    method: 'GET',
    path: '/#Action=GetServiceLinkedRoleDeletionStatus',
    description:
      'Retrieves the status of your service-linked role deletion. After you use <a>DeleteServiceLinkedRole</a> to submit a service-linked role for deletion, you can use the <code>DeletionTaskId</code> parameter in <code>GetServiceLinkedRoleDeletionStatus</code> to check the status of the deletion. If the deletion fails, this operation returns the reason that it failed, if that information is returned by the service.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DeletionTaskId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
      Action: v.literal('GetServiceLinkedRoleDeletionStatus'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetServiceLinkedRoleDeletionStatus = os
  .route({
    method: 'POST',
    path: '/#Action=GetServiceLinkedRoleDeletionStatus',
    description:
      'Retrieves the status of your service-linked role deletion. After you use <a>DeleteServiceLinkedRole</a> to submit a service-linked role for deletion, you can use the <code>DeletionTaskId</code> parameter in <code>GetServiceLinkedRoleDeletionStatus</code> to check the status of the deletion. If the deletion fails, this operation returns the reason that it failed, if that information is returned by the service.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('GetServiceLinkedRoleDeletionStatus'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
