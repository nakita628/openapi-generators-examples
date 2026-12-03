import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteRoute = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteRoute',
    description: 'Deletes the specified route from the specified route table.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DestinationCidrBlock: v.optional(v.string()),
      DestinationIpv6CidrBlock: v.optional(v.string()),
      DestinationPrefixListId: v.optional(v.string()),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      RouteTableId: v.string(),
      Action: v.literal('DeleteRoute'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteRoute = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteRoute',
    description: 'Deletes the specified route from the specified route table.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeleteRoute'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
