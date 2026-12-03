import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteTrafficMirrorTarget = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTrafficMirrorTarget',
    description:
      '<p>Deletes the specified Traffic Mirror target.</p> <p>You cannot delete a Traffic Mirror target that is in use by a Traffic Mirror session.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      TrafficMirrorTargetId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteTrafficMirrorTarget'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTrafficMirrorTarget = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTrafficMirrorTarget',
    description:
      '<p>Deletes the specified Traffic Mirror target.</p> <p>You cannot delete a Traffic Mirror target that is in use by a Traffic Mirror session.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteTrafficMirrorTarget'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
