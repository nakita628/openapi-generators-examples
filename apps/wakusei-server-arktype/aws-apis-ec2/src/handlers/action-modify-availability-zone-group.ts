import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionModifyAvailabilityZoneGroup = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyAvailabilityZoneGroup',
    description:
      '<p>Changes the opt-in status of the Local Zone and Wavelength Zone group for your account.</p> <p>Use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeAvailabilityZones.html"> DescribeAvailabilityZones</a> to view the value for <code>GroupName</code>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      GroupName: type('string'),
      OptInStatus: type("'opted-in' | 'not-opted-in'"),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'ModifyAvailabilityZoneGroup'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'ModifyAvailabilityZoneGroup'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
