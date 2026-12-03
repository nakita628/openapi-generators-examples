import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ClientVpnEndpointId: v.string(),
      VpcId: v.string(),
      SecurityGroupId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([SecurityGroupIdSchema, v.any()])),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('ApplySecurityGroupsToClientVpnTargetNetwork'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('ApplySecurityGroupsToClientVpnTargetNetwork'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
