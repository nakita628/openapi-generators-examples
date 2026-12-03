import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDisableIpamOrganizationAdminAccount = os
  .route({
    method: 'GET',
    path: '/#Action=DisableIpamOrganizationAdminAccount',
    description:
      'Disable the IPAM account. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/enable-integ-ipam.html">Enable integration with Organizations</a> in the <i>Amazon VPC IPAM User Guide</i>. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      DelegatedAdminAccountId: z.string(),
      Action: z.literal('DisableIpamOrganizationAdminAccount'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisableIpamOrganizationAdminAccount = os
  .route({
    method: 'POST',
    path: '/#Action=DisableIpamOrganizationAdminAccount',
    description:
      'Disable the IPAM account. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/enable-integ-ipam.html">Enable integration with Organizations</a> in the <i>Amazon VPC IPAM User Guide</i>. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DisableIpamOrganizationAdminAccount'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
