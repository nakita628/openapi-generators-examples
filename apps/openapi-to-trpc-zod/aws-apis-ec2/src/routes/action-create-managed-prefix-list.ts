import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AddPrefixListEntrySchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateManagedPrefixListRouter = t.router({
  getActionCreateManagedPrefixList: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        PrefixListName: z.string(),
        Entry: z.array(AddPrefixListEntrySchema).min(0).max(100).exactOptional(),
        MaxEntries: z.int(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        AddressFamily: z.string(),
        ClientToken: z.string().exactOptional(),
        Action: z.literal('CreateManagedPrefixList'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateManagedPrefixList: t.procedure
    .input(
      z.object({ Action: z.literal('CreateManagedPrefixList'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
