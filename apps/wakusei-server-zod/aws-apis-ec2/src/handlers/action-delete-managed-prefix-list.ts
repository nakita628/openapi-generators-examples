import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteManagedPrefixList = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteManagedPrefixList',
    description:
      'Deletes the specified managed prefix list. You must first remove all references to the prefix list in your resources.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      PrefixListId: z.string(),
      Action: z.literal('DeleteManagedPrefixList'),
      Version: z.literal('2016-11-15'),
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
    z.object({ Action: z.literal('DeleteManagedPrefixList'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
