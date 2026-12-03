import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionGetManagedPrefixListAssociations = os
  .route({
    method: 'GET',
    path: '/#Action=GetManagedPrefixListAssociations',
    description:
      'Gets information about the resources that are associated with the specified managed prefix list.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      PrefixListId: z.string(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(5).max(255),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('GetManagedPrefixListAssociations'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetManagedPrefixListAssociations = os
  .route({
    method: 'POST',
    path: '/#Action=GetManagedPrefixListAssociations',
    description:
      'Gets information about the resources that are associated with the specified managed prefix list.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('GetManagedPrefixListAssociations'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
