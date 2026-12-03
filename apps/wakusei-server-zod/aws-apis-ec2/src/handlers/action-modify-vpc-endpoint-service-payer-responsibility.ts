import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionModifyVpcEndpointServicePayerResponsibility = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVpcEndpointServicePayerResponsibility',
    description: 'Modifies the payer responsibility for your VPC endpoint service.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      ServiceId: z.string(),
      PayerResponsibility: z.literal('ServiceOwner'),
      Action: z.literal('ModifyVpcEndpointServicePayerResponsibility'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('ModifyVpcEndpointServicePayerResponsibility'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
