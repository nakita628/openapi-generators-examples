import { os } from '@orpc/server'
import * as z from 'zod'
import { AddIpamOperatingRegionSchema, RemoveIpamOperatingRegionSchema } from '../components'

export const getActionModifyIpam = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyIpam',
    description: 'Modify the configurations of an IPAM. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      IpamId: z.string(),
      Description: z.string().exactOptional(),
      AddOperatingRegion: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AddIpamOperatingRegionSchema).min(0).max(50),
        )
        .exactOptional(),
      RemoveOperatingRegion: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(RemoveIpamOperatingRegionSchema).min(0).max(50),
        )
        .exactOptional(),
      Action: z.literal('ModifyIpam'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyIpam = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyIpam',
    description: 'Modify the configurations of an IPAM. ',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('ModifyIpam'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
