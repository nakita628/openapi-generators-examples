import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionRestoreManagedPrefixListVersion = os
  .route({
    method: 'GET',
    path: '/#Action=RestoreManagedPrefixListVersion',
    description:
      'Restores the entries from a previous version of a managed prefix list to a new version of the prefix list.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      PrefixListId: v.string(),
      PreviousVersion: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      CurrentVersion: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      Action: v.literal('RestoreManagedPrefixListVersion'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('RestoreManagedPrefixListVersion'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
