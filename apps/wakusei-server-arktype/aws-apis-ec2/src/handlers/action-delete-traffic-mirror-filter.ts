import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteTrafficMirrorFilter = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTrafficMirrorFilter',
    description:
      '<p>Deletes the specified Traffic Mirror filter.</p> <p>You cannot delete a Traffic Mirror filter that is in use by a Traffic Mirror session.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      TrafficMirrorFilterId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteTrafficMirrorFilter'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTrafficMirrorFilter = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTrafficMirrorFilter',
    description:
      '<p>Deletes the specified Traffic Mirror filter.</p> <p>You cannot delete a Traffic Mirror filter that is in use by a Traffic Mirror session.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteTrafficMirrorFilter'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
