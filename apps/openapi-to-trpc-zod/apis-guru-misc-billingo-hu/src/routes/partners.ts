import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AddressSchema, PartnerListSchema, PartnerSchema, PartnerUpsertSchema } from '../components'

const t = initTRPC.create()

export const partnersRouter = t.router({
  getPartners: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        per_page: z.int().min(1).max(100).default(25).exactOptional(),
      }),
    )
    .output(PartnerListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPartners: t.procedure
    .input(PartnerUpsertSchema)
    .output(PartnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPartnersId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(PartnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPartnersId: t.procedure
    .input(
      z.object({
        id: z.int(),
        account_number: z.string().exactOptional(),
        address: AddressSchema,
        emails: z.array(z.string()).exactOptional(),
        general_ledger_number: z.string().exactOptional(),
        iban: z.string().exactOptional(),
        name: z.string(),
        phone: z.string().exactOptional(),
        swift: z.string().exactOptional(),
        taxcode: z.string().exactOptional(),
      }),
    )
    .output(PartnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePartnersId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
