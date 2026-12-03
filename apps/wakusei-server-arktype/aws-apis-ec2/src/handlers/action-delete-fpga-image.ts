import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteFpgaImage = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteFpgaImage',
    description: 'Deletes the specified Amazon FPGA Image (AFI).',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      FpgaImageId: type('string'),
      Action: type("'DeleteFpgaImage'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteFpgaImage = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteFpgaImage',
    description: 'Deletes the specified Amazon FPGA Image (AFI).',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteFpgaImage'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
