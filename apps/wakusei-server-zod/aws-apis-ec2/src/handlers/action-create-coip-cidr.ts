import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionCreateCoipCidr = os
  .route({
    method: 'GET',
    path: '/#Action=CreateCoipCidr',
    description: ' Creates a range of customer-owned IP addresses. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Cidr: z.string(),
      CoipPoolId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('CreateCoipCidr'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateCoipCidr = os
  .route({
    method: 'POST',
    path: '/#Action=CreateCoipCidr',
    description: ' Creates a range of customer-owned IP addresses. ',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CreateCoipCidr'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
