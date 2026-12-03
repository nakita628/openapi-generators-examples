import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionModifyGlobalCluster = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyGlobalCluster',
    description:
      'Modify a setting for an Amazon Neptune global cluster. You can change one or more database configuration parameters by specifying these parameters and their new values in the request.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      GlobalClusterIdentifier: z
        .string()
        .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
        .min(1)
        .max(255),
      NewGlobalClusterIdentifier: z
        .string()
        .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
        .min(1)
        .max(255)
        .exactOptional(),
      DeletionProtection: z.stringbool().exactOptional(),
      EngineVersion: z.string().exactOptional(),
      AllowMajorVersionUpgrade: z.stringbool().exactOptional(),
      Action: z.literal('ModifyGlobalCluster'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyGlobalCluster = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyGlobalCluster',
    description:
      'Modify a setting for an Amazon Neptune global cluster. You can change one or more database configuration parameters by specifying these parameters and their new values in the request.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('ModifyGlobalCluster'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
