import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionModifyAvailabilityZoneGroup = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyAvailabilityZoneGroup',
    description:
      '<p>Changes the opt-in status of the Local Zone and Wavelength Zone group for your account.</p> <p>Use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeAvailabilityZones.html"> DescribeAvailabilityZones</a> to view the value for <code>GroupName</code>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      GroupName: z.string(),
      OptInStatus: z.enum(['opted-in', 'not-opted-in']),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('ModifyAvailabilityZoneGroup'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyAvailabilityZoneGroup = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyAvailabilityZoneGroup',
    description:
      '<p>Changes the opt-in status of the Local Zone and Wavelength Zone group for your account.</p> <p>Use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeAvailabilityZones.html"> DescribeAvailabilityZones</a> to view the value for <code>GroupName</code>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('ModifyAvailabilityZoneGroup'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
