import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDisassociateVpcCidrBlock = os
  .route({
    method: 'GET',
    path: '/#Action=DisassociateVpcCidrBlock',
    description:
      '<p>Disassociates a CIDR block from a VPC. To disassociate the CIDR block, you must specify its association ID. You can get the association ID by using <a>DescribeVpcs</a>. You must detach or delete all gateways and resources that are associated with the CIDR block before you can disassociate it. </p> <p>You cannot disassociate the CIDR block with which you originally created the VPC (the primary CIDR block).</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AssociationId: v.string(),
      Action: v.literal('DisassociateVpcCidrBlock'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisassociateVpcCidrBlock = os
  .route({
    method: 'POST',
    path: '/#Action=DisassociateVpcCidrBlock',
    description:
      '<p>Disassociates a CIDR block from a VPC. To disassociate the CIDR block, you must specify its association ID. You can get the association ID by using <a>DescribeVpcs</a>. You must detach or delete all gateways and resources that are associated with the CIDR block before you can disassociate it. </p> <p>You cannot disassociate the CIDR block with which you originally created the VPC (the primary CIDR block).</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('DisassociateVpcCidrBlock'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
