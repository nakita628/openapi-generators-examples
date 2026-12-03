import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDisassociateSubnetCidrBlock = os
  .route({
    method: 'GET',
    path: '/#Action=DisassociateSubnetCidrBlock',
    description:
      'Disassociates a CIDR block from a subnet. Currently, you can disassociate an IPv6 CIDR block only. You must detach or delete all gateways and resources that are associated with the CIDR block before you can disassociate it. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AssociationId: z.string(),
      Action: z.literal('DisassociateSubnetCidrBlock'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisassociateSubnetCidrBlock = os
  .route({
    method: 'POST',
    path: '/#Action=DisassociateSubnetCidrBlock',
    description:
      'Disassociates a CIDR block from a subnet. Currently, you can disassociate an IPv6 CIDR block only. You must detach or delete all gateways and resources that are associated with the CIDR block before you can disassociate it. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DisassociateSubnetCidrBlock'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
