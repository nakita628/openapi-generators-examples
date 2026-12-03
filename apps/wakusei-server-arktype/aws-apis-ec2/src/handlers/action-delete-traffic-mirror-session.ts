import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteTrafficMirrorSession = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTrafficMirrorSession',
    description: 'Deletes the specified Traffic Mirror session.',
    successDescription: 'Success',
  })
  .input(
    type({
      TrafficMirrorSessionId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteTrafficMirrorSession'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTrafficMirrorSession = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTrafficMirrorSession',
    description: 'Deletes the specified Traffic Mirror session.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteTrafficMirrorSession'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
