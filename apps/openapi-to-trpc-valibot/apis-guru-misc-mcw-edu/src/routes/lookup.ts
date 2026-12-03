import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RGDIDListRequestSchema } from '../components'

const t = initTRPC.create()

export const lookupRouter = t.router({
  getLookupGeneTypes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLookupIdMapEnsemblGene: t.procedure.input(RGDIDListRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLookupIdMapEnsemblGeneRgdId: t.procedure
    .input(
      v.object({
        rgdId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLookupIdMapEnsemblProtein: t.procedure.input(RGDIDListRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLookupIdMapEnsemblProteinRgdId: t.procedure
    .input(
      v.object({
        rgdId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLookupIdMapEnsemblTranscript: t.procedure.input(RGDIDListRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLookupIdMapEnsemblTranscriptRgdId: t.procedure
    .input(
      v.object({
        rgdId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLookupIdMapGTEx: t.procedure.input(RGDIDListRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLookupIdMapGTExRgdId: t.procedure
    .input(
      v.object({
        rgdId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLookupIdMapGenBankNucleotide: t.procedure.input(RGDIDListRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLookupIdMapGenBankNucleotideRgdId: t.procedure
    .input(
      v.object({
        rgdId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLookupIdMapGenBankProtein: t.procedure.input(RGDIDListRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLookupIdMapGenBankProteinRgdId: t.procedure
    .input(
      v.object({
        rgdId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLookupIdMapHGNC: t.procedure.input(RGDIDListRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLookupIdMapHGNCRgdId: t.procedure
    .input(
      v.object({
        rgdId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLookupIdMapMGI: t.procedure.input(RGDIDListRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLookupIdMapMGIRgdId: t.procedure
    .input(
      v.object({
        rgdId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLookupIdMapNCBIGene: t.procedure.input(RGDIDListRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLookupIdMapNCBIGeneRgdId: t.procedure
    .input(
      v.object({
        rgdId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLookupIdMapUniProt: t.procedure.input(RGDIDListRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLookupIdMapUniProtRgdId: t.procedure
    .input(
      v.object({
        rgdId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLookupMapsSpeciesTypeKey: t.procedure
    .input(
      v.object({
        speciesTypeKey: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLookupSpeciesTypeKeys: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLookupStandardUnitAccId: t.procedure.input(v.object({ accId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
