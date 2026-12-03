import { os } from '@orpc/server'
import * as v from 'valibot'
import { AddIpamOperatingRegionSchema, RemoveIpamOperatingRegionSchema } from '../components'

export const getActionModifyIpam = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyIpam',
    description: 'Modify the configurations of an IPAM. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      IpamId: v.string(),
      Description: v.optional(v.string()),
      AddOperatingRegion: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AddIpamOperatingRegionSchema),
          v.minLength(0),
          v.maxLength(50),
        ),
      ),
      RemoveOperatingRegion: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(RemoveIpamOperatingRegionSchema),
          v.minLength(0),
          v.maxLength(50),
        ),
      ),
      Action: v.literal('ModifyIpam'),
      Version: v.literal('2016-11-15'),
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
  .input(v.object({ Action: v.literal('ModifyIpam'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
