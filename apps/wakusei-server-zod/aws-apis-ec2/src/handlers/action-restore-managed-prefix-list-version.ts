import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionRestoreManagedPrefixListVersion = os
  .route({
    method: 'GET',
    path: '/#Action=RestoreManagedPrefixListVersion',
    description:
      'Restores the entries from a previous version of a managed prefix list to a new version of the prefix list.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      PrefixListId: z.string(),
      PreviousVersion: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      CurrentVersion: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      Action: z.literal('RestoreManagedPrefixListVersion'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRestoreManagedPrefixListVersion = os
  .route({
    method: 'POST',
    path: '/#Action=RestoreManagedPrefixListVersion',
    description:
      'Restores the entries from a previous version of a managed prefix list to a new version of the prefix list.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('RestoreManagedPrefixListVersion'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
