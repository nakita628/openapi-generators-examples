import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionModifyPrivateDnsNameOptions = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyPrivateDnsNameOptions',
    description: 'Modifies the options for instance hostnames for the specified instance.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      InstanceId: z.string(),
      PrivateDnsHostnameType: z.enum(['ip-name', 'resource-name']).exactOptional(),
      EnableResourceNameDnsARecord: z.stringbool().exactOptional(),
      EnableResourceNameDnsAAAARecord: z.stringbool().exactOptional(),
      Action: z.literal('ModifyPrivateDnsNameOptions'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('ModifyPrivateDnsNameOptions'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
