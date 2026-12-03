import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteManagedPrefixList = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteManagedPrefixList',
    description:
      'Deletes the specified managed prefix list. You must first remove all references to the prefix list in your resources.',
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
      Action: v.literal('DeleteManagedPrefixList'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteManagedPrefixList = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteManagedPrefixList',
    description:
      'Deletes the specified managed prefix list. You must first remove all references to the prefix list in your resources.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('DeleteManagedPrefixList'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
