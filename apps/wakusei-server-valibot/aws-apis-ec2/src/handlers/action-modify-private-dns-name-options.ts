import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionModifyPrivateDnsNameOptions = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyPrivateDnsNameOptions',
    description: 'Modifies the options for instance hostnames for the specified instance.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      InstanceId: v.string(),
      PrivateDnsHostnameType: v.optional(v.picklist(['ip-name', 'resource-name'])),
      EnableResourceNameDnsARecord: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      EnableResourceNameDnsAAAARecord: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('ModifyPrivateDnsNameOptions'),
      Version: v.literal('2016-11-15'),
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
  .input(
    v.object({
      Action: v.literal('ModifyPrivateDnsNameOptions'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
