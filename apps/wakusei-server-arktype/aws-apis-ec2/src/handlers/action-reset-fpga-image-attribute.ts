import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionResetFpgaImageAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=ResetFpgaImageAttribute',
    description:
      'Resets the specified attribute of the specified Amazon FPGA Image (AFI) to its default value. You can only reset the load permission attribute.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      FpgaImageId: type('string'),
      'Attribute?': type("'loadPermission'"),
      Action: type("'ResetFpgaImageAttribute'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionResetFpgaImageAttribute = os
  .route({
    method: 'POST',
    path: '/#Action=ResetFpgaImageAttribute',
    description:
      'Resets the specified attribute of the specified Amazon FPGA Image (AFI) to its default value. You can only reset the load permission attribute.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ResetFpgaImageAttribute'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
