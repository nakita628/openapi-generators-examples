import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionCopyFpgaImage = os
  .route({
    method: 'GET',
    path: '/#Action=CopyFpgaImage',
    description: 'Copies the specified Amazon FPGA Image (AFI) to the current Region.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      SourceFpgaImageId: type('string'),
      'Description?': type('string'),
      'Name?': type('string'),
      SourceRegion: type('string'),
      'ClientToken?': type('string'),
      Action: type("'CopyFpgaImage'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCopyFpgaImage = os
  .route({
    method: 'POST',
    path: '/#Action=CopyFpgaImage',
    description: 'Copies the specified Amazon FPGA Image (AFI) to the current Region.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CopyFpgaImage'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
