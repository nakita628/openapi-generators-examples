import { os } from '@orpc/server'
import { type } from 'arktype'
import { AddIpamOperatingRegionSchema, RemoveIpamOperatingRegionSchema } from '../components'

export const getActionModifyIpam = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyIpam',
    description: 'Modify the configurations of an IPAM. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      IpamId: type('string'),
      'Description?': type('string'),
      'AddOperatingRegion?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(AddIpamOperatingRegionSchema).array()).and(type('0 <= unknown[] <= 50')),
      ),
      'RemoveOperatingRegion?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(RemoveIpamOperatingRegionSchema).array()).and(type('0 <= unknown[] <= 50')),
      ),
      Action: type("'ModifyIpam'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyIpam = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyIpam',
    description: 'Modify the configurations of an IPAM. ',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyIpam'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
