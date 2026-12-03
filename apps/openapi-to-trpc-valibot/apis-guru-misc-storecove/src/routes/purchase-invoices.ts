import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PurchaseInvoiceSchema, PurchaseInvoiceUblSchema } from '../components'

const t = initTRPC.create()

export const purchaseInvoicesRouter = t.router({
  getPurchaseInvoicesGuid: t.procedure
    .input(
      v.object({
        guid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        pmv: v.optional(v.string(), '1.0'),
      }),
    )
    .output(PurchaseInvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPurchaseInvoicesGuidPackaging: t.procedure
    .input(
      v.object({
        guid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        packaging: v.optional(v.picklist(['json', 'ubl', 'original']), 'json'),
        pmv: v.optional(v.string(), '1.0'),
      }),
    )
    .output(PurchaseInvoiceUblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPurchaseInvoicesGuidPackagingPackageVersion: t.procedure
    .input(
      v.object({
        guid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        packaging: v.optional(v.literal('ubl'), 'ubl'),
        package_version: v.optional(
          v.picklist(['si11', 'si12', 'si20', 'aunz', 'sg', 'jp', 'en16931', 'original']),
          'si11',
        ),
      }),
    )
    .output(PurchaseInvoiceUblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
