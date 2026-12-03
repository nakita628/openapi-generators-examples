import { os } from '@orpc/server'
import * as v from 'valibot'
import { AddPrefixListEntrySchema, TagSpecificationSchema } from '../components'

export const getActionCreateManagedPrefixList = os
  .route({
    method: 'GET',
    path: '/#Action=CreateManagedPrefixList',
    description:
      'Creates a managed prefix list. You can specify one or more entries for the prefix list. Each entry consists of a CIDR block and an optional description.',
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
      PrefixListName: v.string(),
      Entry: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AddPrefixListEntrySchema),
          v.minLength(0),
          v.maxLength(100),
        ),
      ),
      MaxEntries: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      TagSpecification: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSpecificationSchema, v.any()])),
        ),
      ),
      AddressFamily: v.string(),
      ClientToken: v.optional(v.string()),
      Action: v.literal('CreateManagedPrefixList'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateManagedPrefixList = os
  .route({
    method: 'POST',
    path: '/#Action=CreateManagedPrefixList',
    description:
      'Creates a managed prefix list. You can specify one or more entries for the prefix list. Each entry consists of a CIDR block and an optional description.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('CreateManagedPrefixList'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
