import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PurchaseInvoiceSchema, PurchaseInvoiceUblSchema } from '../components'

const t = initTRPC.create()

export const purchaseInvoicesRouter = t.router({
  getPurchaseInvoicesGuid: t.procedure
    .input(z.object({ guid: z.uuid(), pmv: z.string().default('1.0').exactOptional() }))
    .output(PurchaseInvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPurchaseInvoicesGuidPackaging: t.procedure
    .input(
      z.object({
        guid: z.uuid(),
        packaging: z.enum(['json', 'ubl', 'original']).default('json'),
        pmv: z.string().default('1.0').exactOptional(),
      }),
    )
    .output(PurchaseInvoiceUblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPurchaseInvoicesGuidPackagingPackageVersion: t.procedure
    .input(
      z.object({
        guid: z.uuid(),
        packaging: z.literal('ubl').default('ubl'),
        package_version: z
          .enum(['si11', 'si12', 'si20', 'aunz', 'sg', 'jp', 'en16931', 'original'])
          .default('si11'),
      }),
    )
    .output(PurchaseInvoiceUblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
