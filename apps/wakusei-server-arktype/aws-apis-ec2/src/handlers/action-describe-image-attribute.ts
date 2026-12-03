import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeImageAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeImageAttribute',
    description:
      'Describes the specified attribute of the specified AMI. You can specify only one attribute at a time.',
    successDescription: 'Success',
  })
  .input(
    type({
      Attribute: type(
        "'description' | 'kernel' | 'ramdisk' | 'launchPermission' | 'productCodes' | 'blockDeviceMapping' | 'sriovNetSupport' | 'bootMode' | 'tpmSupport' | 'uefiData' | 'lastLaunchedTime' | 'imdsSupport'",
      ),
      ImageId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DescribeImageAttribute'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeImageAttribute = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeImageAttribute',
    description:
      'Describes the specified attribute of the specified AMI. You can specify only one attribute at a time.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeImageAttribute'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
