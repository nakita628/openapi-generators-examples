import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDisableIpamOrganizationAdminAccount = os
  .route({
    method: 'GET',
    path: '/#Action=DisableIpamOrganizationAdminAccount',
    description:
      'Disable the IPAM account. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/enable-integ-ipam.html">Enable integration with Organizations</a> in the <i>Amazon VPC IPAM User Guide</i>. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      DelegatedAdminAccountId: type('string'),
      Action: type("'DisableIpamOrganizationAdminAccount'"),
      Version: type("'2016-11-15'"),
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
    type({ Action: type("'DisableIpamOrganizationAdminAccount'"), Version: type("'2016-11-15'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
