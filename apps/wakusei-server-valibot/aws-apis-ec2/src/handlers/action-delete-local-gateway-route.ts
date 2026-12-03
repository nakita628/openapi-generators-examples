import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteLocalGatewayRoute = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteLocalGatewayRoute',
    description: 'Deletes the specified route from the specified local gateway route table.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DestinationCidrBlock: v.optional(v.string()),
      LocalGatewayRouteTableId: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      DestinationPrefixListId: v.optional(v.string()),
      Action: v.literal('DeleteLocalGatewayRoute'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteLocalGatewayRoute = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteLocalGatewayRoute',
    description: 'Deletes the specified route from the specified local gateway route table.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('DeleteLocalGatewayRoute'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
