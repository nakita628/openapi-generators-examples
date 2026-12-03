import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeInstanceAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeInstanceAttribute',
    description:
      'Describes the specified attribute of the specified instance. You can specify only one attribute at a time. Valid attribute values are: <code>instanceType</code> | <code>kernel</code> | <code>ramdisk</code> | <code>userData</code> | <code>disableApiTermination</code> | <code>instanceInitiatedShutdownBehavior</code> | <code>rootDeviceName</code> | <code>blockDeviceMapping</code> | <code>productCodes</code> | <code>sourceDestCheck</code> | <code>groupSet</code> | <code>ebsOptimized</code> | <code>sriovNetSupport</code> ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Attribute: z.enum([
        'instanceType',
        'kernel',
        'ramdisk',
        'userData',
        'disableApiTermination',
        'instanceInitiatedShutdownBehavior',
        'rootDeviceName',
        'blockDeviceMapping',
        'productCodes',
        'sourceDestCheck',
        'groupSet',
        'ebsOptimized',
        'sriovNetSupport',
        'enaSupport',
        'enclaveOptions',
        'disableApiStop',
      ]),
      DryRun: z.stringbool().exactOptional(),
      InstanceId: z.string(),
      Action: z.literal('DescribeInstanceAttribute'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeInstanceAttribute = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeInstanceAttribute',
    description:
      'Describes the specified attribute of the specified instance. You can specify only one attribute at a time. Valid attribute values are: <code>instanceType</code> | <code>kernel</code> | <code>ramdisk</code> | <code>userData</code> | <code>disableApiTermination</code> | <code>instanceInitiatedShutdownBehavior</code> | <code>rootDeviceName</code> | <code>blockDeviceMapping</code> | <code>productCodes</code> | <code>sourceDestCheck</code> | <code>groupSet</code> | <code>ebsOptimized</code> | <code>sriovNetSupport</code> ',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DescribeInstanceAttribute'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
