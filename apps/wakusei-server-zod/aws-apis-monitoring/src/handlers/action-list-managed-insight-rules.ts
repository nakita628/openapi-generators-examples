import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionListManagedInsightRules = os
  .route({
    method: 'GET',
    path: '/#Action=ListManagedInsightRules',
    description:
      ' Returns a list that contains the number of managed Contributor Insights rules in your account. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceARN: z.string().min(1).max(1024),
      NextToken: z.string().exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .exactOptional(),
      Action: z.literal('ListManagedInsightRules'),
      Version: z.literal('2010-08-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListManagedInsightRules = os
  .route({
    method: 'POST',
    path: '/#Action=ListManagedInsightRules',
    description:
      ' Returns a list that contains the number of managed Contributor Insights rules in your account. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('ListManagedInsightRules'),
      Version: z.literal('2010-08-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
