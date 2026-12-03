import { os } from '@orpc/server'
import * as z from 'zod'
import { SecurityGroupIdSchema } from '../components'

export const getActionApplySecurityGroupsToClientVpnTargetNetwork = os
  .route({
    method: 'GET',
    path: '/#Action=ApplySecurityGroupsToClientVpnTargetNetwork',
    description:
      'Applies a security group to the association between the target network and the Client VPN endpoint. This action replaces the existing security groups with the specified security groups.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClientVpnEndpointId: z.string(),
      VpcId: z.string(),
      SecurityGroupId: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(SecurityGroupIdSchema, z.any())),
      ),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('ApplySecurityGroupsToClientVpnTargetNetwork'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionApplySecurityGroupsToClientVpnTargetNetwork = os
  .route({
    method: 'POST',
    path: '/#Action=ApplySecurityGroupsToClientVpnTargetNetwork',
    description:
      'Applies a security group to the association between the target network and the Client VPN endpoint. This action replaces the existing security groups with the specified security groups.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('ApplySecurityGroupsToClientVpnTargetNetwork'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
