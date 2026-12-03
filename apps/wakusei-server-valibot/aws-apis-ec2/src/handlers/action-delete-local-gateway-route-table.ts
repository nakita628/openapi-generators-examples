import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteLocalGatewayRouteTable = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteLocalGatewayRouteTable',
    description: ' Deletes a local gateway route table. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      LocalGatewayRouteTableId: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DeleteLocalGatewayRouteTable'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteLocalGatewayRouteTable = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteLocalGatewayRouteTable',
    description: ' Deletes a local gateway route table. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DeleteLocalGatewayRouteTable'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
