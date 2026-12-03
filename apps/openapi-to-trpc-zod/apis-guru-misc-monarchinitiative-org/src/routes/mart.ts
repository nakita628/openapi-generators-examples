import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const martRouter = t.router({
  getMartCaseObjectCategoryTaxon: t.procedure
    .input(
      z.object({
        taxon: z.string(),
        object_category: z.string(),
        slim: z.array(z.string()).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMartDiseaseObjectCategoryTaxon: t.procedure
    .input(
      z.object({
        taxon: z.string(),
        object_category: z.string(),
        slim: z.array(z.string()).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMartGeneObjectCategoryTaxon: t.procedure
    .input(
      z.object({
        taxon: z.string(),
        object_category: z.string(),
        slim: z.array(z.string()).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMartOrthologTaxon1Taxon2: t.procedure
    .input(z.object({ taxon2: z.string(), taxon1: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMartParalogTaxon1Taxon2: t.procedure
    .input(z.object({ taxon2: z.string(), taxon1: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
