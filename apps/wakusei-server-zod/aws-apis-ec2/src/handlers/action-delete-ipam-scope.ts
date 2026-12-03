import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteIpamScope = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteIpamScope',
    description:
      '<p>Delete the scope for an IPAM. You cannot delete the default scopes.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/delete-scope-ipam.html">Delete a scope</a> in the <i>Amazon VPC IPAM User Guide</i>. </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      IpamScopeId: z.string(),
      Action: z.literal('DeleteIpamScope'),
      Version: z.literal('2016-11-15'),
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
  .input(z.object({ Action: z.literal('DeleteIpamScope'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
