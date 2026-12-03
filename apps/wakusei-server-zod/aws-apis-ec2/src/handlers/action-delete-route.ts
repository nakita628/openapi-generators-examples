import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteRoute = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteRoute',
    description: 'Deletes the specified route from the specified route table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DestinationCidrBlock: z.string().exactOptional(),
      DestinationIpv6CidrBlock: z.string().exactOptional(),
      DestinationPrefixListId: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      RouteTableId: z.string(),
      Action: z.literal('DeleteRoute'),
      Version: z.literal('2016-11-15'),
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
  .input(z.object({ Action: z.literal('DeleteRoute'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
