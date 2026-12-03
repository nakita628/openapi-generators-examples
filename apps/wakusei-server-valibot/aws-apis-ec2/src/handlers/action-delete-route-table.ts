import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteRouteTable = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteRouteTable',
    description:
      "Deletes the specified route table. You must disassociate the route table from any subnets before you can delete it. You can't delete the main route table.",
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
      RouteTableId: v.string(),
      Action: v.literal('DeleteRouteTable'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteRouteTable = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteRouteTable',
    description:
      "Deletes the specified route table. You must disassociate the route table from any subnets before you can delete it. You can't delete the main route table.",
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeleteRouteTable'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
