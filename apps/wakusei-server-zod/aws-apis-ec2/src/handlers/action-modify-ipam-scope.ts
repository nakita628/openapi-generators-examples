import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionModifyIpamScope = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyIpamScope',
    description: 'Modify an IPAM scope.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      IpamScopeId: z.string(),
      Description: z.string().exactOptional(),
      Action: z.literal('ModifyIpamScope'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyIpamScope = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyIpamScope',
    description: 'Modify an IPAM scope.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('ModifyIpamScope'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
