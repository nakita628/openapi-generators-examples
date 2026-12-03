import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteRouteTable = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteRouteTable',
    description:
      "Deletes the specified route table. You must disassociate the route table from any subnets before you can delete it. You can't delete the main route table.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      RouteTableId: z.string(),
      Action: z.literal('DeleteRouteTable'),
      Version: z.literal('2016-11-15'),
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
  .input(z.object({ Action: z.literal('DeleteRouteTable'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
