import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeImageAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeImageAttribute',
    description:
      'Describes the specified attribute of the specified AMI. You can specify only one attribute at a time.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Attribute: v.picklist([
        'description',
        'kernel',
        'ramdisk',
        'launchPermission',
        'productCodes',
        'blockDeviceMapping',
        'sriovNetSupport',
        'bootMode',
        'tpmSupport',
        'uefiData',
        'lastLaunchedTime',
        'imdsSupport',
      ]),
      ImageId: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DescribeImageAttribute'),
      Version: v.literal('2016-11-15'),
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
  .input(
    v.object({ Action: v.literal('DescribeImageAttribute'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
