import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      PrefixListId: v.string(),
      CurrentVersion: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      PrefixListName: v.optional(v.string()),
      AddEntry: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AddPrefixListEntrySchema),
          v.minLength(0),
          v.maxLength(100),
        ),
      ),
      RemoveEntry: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(RemovePrefixListEntrySchema),
          v.minLength(0),
          v.maxLength(100),
        ),
      ),
      MaxEntries: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      Action: v.literal('ModifyManagedPrefixList'),
      Version: v.literal('2016-11-15'),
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
    v.object({ Action: v.literal('ModifyManagedPrefixList'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
