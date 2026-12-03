import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteIpamScope = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteIpamScope',
    description:
      '<p>Delete the scope for an IPAM. You cannot delete the default scopes.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/delete-scope-ipam.html">Delete a scope</a> in the <i>Amazon VPC IPAM User Guide</i>. </p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      IpamScopeId: type('string'),
      Action: type("'DeleteIpamScope'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteIpamScope = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteIpamScope',
    description:
      '<p>Delete the scope for an IPAM. You cannot delete the default scopes.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/delete-scope-ipam.html">Delete a scope</a> in the <i>Amazon VPC IPAM User Guide</i>. </p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteIpamScope'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
