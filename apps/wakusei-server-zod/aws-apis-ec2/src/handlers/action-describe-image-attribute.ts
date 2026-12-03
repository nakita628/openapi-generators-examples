import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeImageAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeImageAttribute',
    description:
      'Describes the specified attribute of the specified AMI. You can specify only one attribute at a time.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Attribute: z.enum([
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
      ImageId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DescribeImageAttribute'),
      Version: z.literal('2016-11-15'),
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
    z.object({ Action: z.literal('DescribeImageAttribute'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
