import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionApplyPendingMaintenanceAction = os
  .route({
    method: 'GET',
    path: '/#Action=ApplyPendingMaintenanceAction',
    description:
      'Applies a pending maintenance action to a resource (for example, to an Amazon DocumentDB instance).',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceIdentifier: z.string(),
      ApplyAction: z.string(),
      OptInType: z.string(),
      Action: z.literal('ApplyPendingMaintenanceAction'),
      Version: z.literal('2014-10-31'),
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
    z.object({
      Action: z.literal('ApplyPendingMaintenanceAction'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
