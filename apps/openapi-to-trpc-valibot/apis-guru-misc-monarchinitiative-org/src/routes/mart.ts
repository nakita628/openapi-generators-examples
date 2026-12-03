import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const martRouter = t.router({
  getMartCaseObjectCategoryTaxon: t.procedure
    .input(
      v.object({
        taxon: v.string(),
        object_category: v.string(),
        slim: v.optional(v.array(v.string())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMartDiseaseObjectCategoryTaxon: t.procedure
    .input(
      v.object({
        taxon: v.string(),
        object_category: v.string(),
        slim: v.optional(v.array(v.string())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMartGeneObjectCategoryTaxon: t.procedure
    .input(
      v.object({
        taxon: v.string(),
        object_category: v.string(),
        slim: v.optional(v.array(v.string())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMartOrthologTaxon1Taxon2: t.procedure
    .input(v.object({ taxon2: v.string(), taxon1: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMartParalogTaxon1Taxon2: t.procedure
    .input(v.object({ taxon2: v.string(), taxon1: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
