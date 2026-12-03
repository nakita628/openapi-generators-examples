import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionModifyPrivateDnsNameOptions = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyPrivateDnsNameOptions',
    description: 'Modifies the options for instance hostnames for the specified instance.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      InstanceId: type('string'),
      'PrivateDnsHostnameType?': type("'ip-name' | 'resource-name'"),
      'EnableResourceNameDnsARecord?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'EnableResourceNameDnsAAAARecord?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      Action: type("'ModifyPrivateDnsNameOptions'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyPrivateDnsNameOptions = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyPrivateDnsNameOptions',
    description: 'Modifies the options for instance hostnames for the specified instance.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyPrivateDnsNameOptions'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
