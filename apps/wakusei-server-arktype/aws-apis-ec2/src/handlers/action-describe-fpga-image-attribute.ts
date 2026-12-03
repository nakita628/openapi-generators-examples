import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeFpgaImageAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeFpgaImageAttribute',
    description: 'Describes the specified attribute of the specified Amazon FPGA Image (AFI).',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      FpgaImageId: type('string'),
      Attribute: type("'description' | 'name' | 'loadPermission' | 'productCodes'"),
      Action: type("'DescribeFpgaImageAttribute'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeFpgaImageAttribute = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeFpgaImageAttribute',
    description: 'Describes the specified attribute of the specified Amazon FPGA Image (AFI).',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeFpgaImageAttribute'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
