import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDisassociateTrunkInterface = os
  .route({
    method: 'GET',
    path: '/#Action=DisassociateTrunkInterface',
    description:
      '<note> <p>This API action is currently in <b>limited preview only</b>. If you are interested in using this feature, contact your account manager.</p> </note> <p>Removes an association between a branch network interface with a trunk network interface.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      AssociationId: type('string'),
      'ClientToken?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DisassociateTrunkInterface'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisassociateTrunkInterface = os
  .route({
    method: 'POST',
    path: '/#Action=DisassociateTrunkInterface',
    description:
      '<note> <p>This API action is currently in <b>limited preview only</b>. If you are interested in using this feature, contact your account manager.</p> </note> <p>Removes an association between a branch network interface with a trunk network interface.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DisassociateTrunkInterface'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
