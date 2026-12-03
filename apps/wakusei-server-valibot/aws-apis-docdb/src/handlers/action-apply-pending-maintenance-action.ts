import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionApplyPendingMaintenanceAction = os
  .route({
    method: 'GET',
    path: '/#Action=ApplyPendingMaintenanceAction',
    description:
      'Applies a pending maintenance action to a resource (for example, to an Amazon DocumentDB instance).',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ResourceIdentifier: v.string(),
      ApplyAction: v.string(),
      OptInType: v.string(),
      Action: v.literal('ApplyPendingMaintenanceAction'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionApplyPendingMaintenanceAction = os
  .route({
    method: 'POST',
    path: '/#Action=ApplyPendingMaintenanceAction',
    description:
      'Applies a pending maintenance action to a resource (for example, to an Amazon DocumentDB instance).',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('ApplyPendingMaintenanceAction'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
