import { os } from '@orpc/server'
import * as z from 'zod'
import { AddPrefixListEntrySchema, RemovePrefixListEntrySchema } from '../components'

export const getActionModifyManagedPrefixList = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyManagedPrefixList',
    description:
      '<p>Modifies the specified managed prefix list.</p> <p>Adding or removing entries in a prefix list creates a new version of the prefix list. Changing the name of the prefix list does not affect the version.</p> <p>If you specify a current version number that does not match the true current version number, the request fails.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      PrefixListId: z.string(),
      CurrentVersion: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      PrefixListName: z.string().exactOptional(),
      AddEntry: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AddPrefixListEntrySchema).min(0).max(100),
        )
        .exactOptional(),
      RemoveEntry: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(RemovePrefixListEntrySchema).min(0).max(100),
        )
        .exactOptional(),
      MaxEntries: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Action: z.literal('ModifyManagedPrefixList'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyManagedPrefixList = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyManagedPrefixList',
    description:
      '<p>Modifies the specified managed prefix list.</p> <p>Adding or removing entries in a prefix list creates a new version of the prefix list. Changing the name of the prefix list does not affect the version.</p> <p>If you specify a current version number that does not match the true current version number, the request fails.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('ModifyManagedPrefixList'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
