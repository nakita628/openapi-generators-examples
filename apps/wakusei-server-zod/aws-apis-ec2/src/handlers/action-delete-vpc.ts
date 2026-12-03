import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteVpc = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteVpc',
    description:
      'Deletes the specified VPC. You must detach or delete all gateways and resources that are associated with the VPC before you can delete it. For example, you must terminate all instances running in the VPC, delete all security groups associated with the VPC (except the default one), delete all route tables associated with the VPC (except the default one), and so on.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      VpcId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteVpc'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteVpc = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteVpc',
    description:
      'Deletes the specified VPC. You must detach or delete all gateways and resources that are associated with the VPC before you can delete it. For example, you must terminate all instances running in the VPC, delete all security groups associated with the VPC (except the default one), delete all route tables associated with the VPC (except the default one), and so on.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteVpc'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
