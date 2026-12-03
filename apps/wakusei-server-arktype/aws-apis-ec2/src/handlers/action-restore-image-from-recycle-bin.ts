import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionRestoreImageFromRecycleBin = os
  .route({
    method: 'GET',
    path: '/#Action=RestoreImageFromRecycleBin',
    description:
      'Restores an AMI from the Recycle Bin. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/recycle-bin.html">Recycle Bin</a> in the <i>Amazon EC2 User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    type({
      ImageId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'RestoreImageFromRecycleBin'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRestoreImageFromRecycleBin = os
  .route({
    method: 'POST',
    path: '/#Action=RestoreImageFromRecycleBin',
    description:
      'Restores an AMI from the Recycle Bin. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/recycle-bin.html">Recycle Bin</a> in the <i>Amazon EC2 User Guide</i>.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'RestoreImageFromRecycleBin'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
