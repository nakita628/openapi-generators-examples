import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionModifyVpcEndpointServicePayerResponsibility = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVpcEndpointServicePayerResponsibility',
    description: 'Modifies the payer responsibility for your VPC endpoint service.',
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
      ServiceId: v.string(),
      PayerResponsibility: v.literal('ServiceOwner'),
      Action: v.literal('ModifyVpcEndpointServicePayerResponsibility'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyVpcEndpointServicePayerResponsibility = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyVpcEndpointServicePayerResponsibility',
    description: 'Modifies the payer responsibility for your VPC endpoint service.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('ModifyVpcEndpointServicePayerResponsibility'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
