import { os } from '@orpc/server'
import { type } from 'arktype'
import { RegionalConfigurationSchema } from '../components'

export const getActionIncreaseNodeGroupsInGlobalReplicationGroup = os
  .route({
    method: 'GET',
    path: '/#Action=IncreaseNodeGroupsInGlobalReplicationGroup',
    description: 'Increase the number of node groups in the Global datastore',
    successDescription: 'Success',
  })
  .input(
    type({
      GlobalReplicationGroupId: type('string'),
      NodeGroupCount: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'RegionalConfigurations?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(RegionalConfigurationSchema).and('unknown')).array(),
      ),
      ApplyImmediately: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'IncreaseNodeGroupsInGlobalReplicationGroup'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionIncreaseNodeGroupsInGlobalReplicationGroup = os
  .route({
    method: 'POST',
    path: '/#Action=IncreaseNodeGroupsInGlobalReplicationGroup',
    description: 'Increase the number of node groups in the Global datastore',
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type("'IncreaseNodeGroupsInGlobalReplicationGroup'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
