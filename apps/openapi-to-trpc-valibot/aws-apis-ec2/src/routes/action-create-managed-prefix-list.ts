import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AddPrefixListEntrySchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateManagedPrefixListRouter = t.router({
  getActionCreateManagedPrefixList: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        PrefixListName: v.string(),
        Entry: v.optional(
          v.pipe(v.array(AddPrefixListEntrySchema), v.minLength(0), v.maxLength(100)),
        ),
        MaxEntries: v.pipe(v.number(), v.integer()),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        AddressFamily: v.string(),
        ClientToken: v.optional(v.string()),
        Action: v.literal('CreateManagedPrefixList'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateManagedPrefixList: t.procedure
    .input(
      v.object({ Action: v.literal('CreateManagedPrefixList'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
