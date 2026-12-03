import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteInternetGateway = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteInternetGateway',
    description:
      'Deletes the specified internet gateway. You must detach the internet gateway from the VPC before you can delete it.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      InternetGatewayId: z.string(),
      Action: z.literal('DeleteInternetGateway'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteInternetGateway = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteInternetGateway',
    description:
      'Deletes the specified internet gateway. You must detach the internet gateway from the VPC before you can delete it.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteInternetGateway'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
