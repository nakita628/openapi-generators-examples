import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionModifyGlobalReplicationGroup = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyGlobalReplicationGroup',
    description: 'Modifies the settings for a Global datastore.',
    successDescription: 'Success',
  })
  .input(
    type({
      GlobalReplicationGroupId: type('string'),
      ApplyImmediately: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'CacheNodeType?': type('string'),
      'EngineVersion?': type('string'),
      'CacheParameterGroupName?': type('string'),
      'GlobalReplicationGroupDescription?': type('string'),
      'AutomaticFailoverEnabled?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      Action: type("'ModifyGlobalReplicationGroup'"),
      Version: type("'2015-02-02'"),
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
  .input(type({ Action: type("'ModifyGlobalReplicationGroup'"), Version: type("'2015-02-02'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
