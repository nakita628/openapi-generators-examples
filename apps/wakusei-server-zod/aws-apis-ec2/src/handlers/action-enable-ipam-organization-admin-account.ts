import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionEnableIpamOrganizationAdminAccount = os
  .route({
    method: 'GET',
    path: '/#Action=EnableIpamOrganizationAdminAccount',
    description:
      'Enable an Organizations member account as the IPAM admin account. You cannot select the Organizations management account as the IPAM admin account. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/enable-integ-ipam.html">Enable integration with Organizations</a> in the <i>Amazon VPC IPAM User Guide</i>. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      DelegatedAdminAccountId: z.string(),
      Action: z.literal('EnableIpamOrganizationAdminAccount'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionEnableIpamOrganizationAdminAccount = os
  .route({
    method: 'POST',
    path: '/#Action=EnableIpamOrganizationAdminAccount',
    description:
      'Enable an Organizations member account as the IPAM admin account. You cannot select the Organizations management account as the IPAM admin account. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/enable-integ-ipam.html">Enable integration with Organizations</a> in the <i>Amazon VPC IPAM User Guide</i>. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('EnableIpamOrganizationAdminAccount'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
