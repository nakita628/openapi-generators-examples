import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AddressSchema, PartnerListSchema, PartnerSchema, PartnerUpsertSchema } from '../components'

const t = initTRPC.create()

export const partnersRouter = t.router({
  getPartners: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(PartnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPartnersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        account_number: v.optional(v.string()),
        address: AddressSchema,
        emails: v.optional(v.array(v.string())),
        general_ledger_number: v.optional(v.string()),
        iban: v.optional(v.string()),
        name: v.string(),
        phone: v.optional(v.string()),
        swift: v.optional(v.string()),
        taxcode: v.optional(v.string()),
      }),
    )
    .output(PartnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePartnersId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
