import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionModifyGlobalReplicationGroup = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyGlobalReplicationGroup',
    description: 'Modifies the settings for a Global datastore.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      GlobalReplicationGroupId: v.string(),
      ApplyImmediately: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      CacheNodeType: v.optional(v.string()),
      EngineVersion: v.optional(v.string()),
      CacheParameterGroupName: v.optional(v.string()),
      GlobalReplicationGroupDescription: v.optional(v.string()),
      AutomaticFailoverEnabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('ModifyGlobalReplicationGroup'),
      Version: v.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyGlobalReplicationGroup = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyGlobalReplicationGroup',
    description: 'Modifies the settings for a Global datastore.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('ModifyGlobalReplicationGroup'),
      Version: v.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
