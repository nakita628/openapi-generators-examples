import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionModifyClusterMaintenance = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyClusterMaintenance',
    description: 'Modifies the maintenance settings of a cluster.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClusterIdentifier: z.string().max(2147483647),
      DeferMaintenance: z.stringbool().exactOptional(),
      DeferMaintenanceIdentifier: z.string().max(2147483647).exactOptional(),
      DeferMaintenanceStartTime: z.iso.datetime({ offset: true }).exactOptional(),
      DeferMaintenanceEndTime: z.iso.datetime({ offset: true }).exactOptional(),
      DeferMaintenanceDuration: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Action: z.literal('ModifyClusterMaintenance'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyClusterMaintenance = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyClusterMaintenance',
    description: 'Modifies the maintenance settings of a cluster.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('ModifyClusterMaintenance'), Version: z.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
