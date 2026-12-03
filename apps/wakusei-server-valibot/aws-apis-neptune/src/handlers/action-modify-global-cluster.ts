import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionModifyGlobalCluster = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyGlobalCluster',
    description:
      'Modify a setting for an Amazon Neptune global cluster. You can change one or more database configuration parameters by specifying these parameters and their new values in the request.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      GlobalClusterIdentifier: v.pipe(
        v.string(),
        v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
      NewGlobalClusterIdentifier: v.optional(
        v.pipe(
          v.string(),
          v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      ),
      DeletionProtection: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      EngineVersion: v.optional(v.string()),
      AllowMajorVersionUpgrade: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('ModifyGlobalCluster'),
      Version: v.literal('2014-10-31'),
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
  .input(v.object({ Action: v.literal('ModifyGlobalCluster'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
