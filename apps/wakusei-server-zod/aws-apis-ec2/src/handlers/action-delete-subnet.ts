import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteSubnet = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteSubnet',
    description:
      'Deletes the specified subnet. You must terminate all running instances in the subnet before you can delete the subnet.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      SubnetId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteSubnet'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteSubnet = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteSubnet',
    description:
      'Deletes the specified subnet. You must terminate all running instances in the subnet before you can delete the subnet.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteSubnet'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
