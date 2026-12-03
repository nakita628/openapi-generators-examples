import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionGetManagedPrefixListEntries = os
  .route({
    method: 'GET',
    path: '/#Action=GetManagedPrefixListEntries',
    description: 'Gets information about the entries for a specified managed prefix list.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      PrefixListId: z.string(),
      TargetVersion: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('GetManagedPrefixListEntries'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetManagedPrefixListEntries = os
  .route({
    method: 'POST',
    path: '/#Action=GetManagedPrefixListEntries',
    description: 'Gets information about the entries for a specified managed prefix list.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('GetManagedPrefixListEntries'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
