import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDetachNetworkInterface = os
  .route({
    method: 'GET',
    path: '/#Action=DetachNetworkInterface',
    description: 'Detaches a network interface from an instance.',
    successDescription: 'Success',
  })
  .input(
    type({
      AttachmentId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DetachNetworkInterface'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDetachNetworkInterface = os
  .route({
    method: 'POST',
    path: '/#Action=DetachNetworkInterface',
    description: 'Detaches a network interface from an instance.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DetachNetworkInterface'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
