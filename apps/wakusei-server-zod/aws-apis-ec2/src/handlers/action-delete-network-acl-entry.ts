import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteNetworkAclEntry = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteNetworkAclEntry',
    description:
      'Deletes the specified ingress or egress entry (rule) from the specified network ACL.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      Egress: z.stringbool(),
      NetworkAclId: z.string(),
      RuleNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      Action: z.literal('DeleteNetworkAclEntry'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteNetworkAclEntry = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteNetworkAclEntry',
    description:
      'Deletes the specified ingress or egress entry (rule) from the specified network ACL.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteNetworkAclEntry'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
