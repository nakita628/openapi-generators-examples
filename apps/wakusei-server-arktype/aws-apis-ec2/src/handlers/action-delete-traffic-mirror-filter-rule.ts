import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteTrafficMirrorFilterRule = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTrafficMirrorFilterRule',
    description: 'Deletes the specified Traffic Mirror rule.',
    successDescription: 'Success',
  })
  .input(
    type({
      TrafficMirrorFilterRuleId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteTrafficMirrorFilterRule'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTrafficMirrorFilterRule = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTrafficMirrorFilterRule',
    description: 'Deletes the specified Traffic Mirror rule.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteTrafficMirrorFilterRule'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
