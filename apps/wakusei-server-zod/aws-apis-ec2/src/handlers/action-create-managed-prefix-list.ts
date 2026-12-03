import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      DryRun: z.stringbool().exactOptional(),
      PrefixListName: z.string(),
      Entry: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AddPrefixListEntrySchema).min(0).max(100),
        )
        .exactOptional(),
      MaxEntries: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      TagSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      AddressFamily: z.string(),
      ClientToken: z.string().exactOptional(),
      Action: z.literal('CreateManagedPrefixList'),
      Version: z.literal('2016-11-15'),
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
    z.object({ Action: z.literal('CreateManagedPrefixList'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
