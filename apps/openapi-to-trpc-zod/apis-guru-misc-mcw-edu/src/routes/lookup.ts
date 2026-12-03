import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RGDIDListRequestSchema } from '../components'

const t = initTRPC.create()

export const lookupRouter = t.router({
  getLookupGeneTypes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLookupIdMapEnsemblGene: t.procedure.input(RGDIDListRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLookupIdMapEnsemblGeneRgdId: t.procedure.input(z.object({ rgdId: z.int32() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLookupIdMapEnsemblProtein: t.procedure.input(RGDIDListRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLookupIdMapEnsemblProteinRgdId: t.procedure.input(z.object({ rgdId: z.int32() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLookupIdMapEnsemblTranscript: t.procedure.input(RGDIDListRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLookupIdMapEnsemblTranscriptRgdId: t.procedure
    .input(z.object({ rgdId: z.int32() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLookupIdMapGTEx: t.procedure.input(RGDIDListRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLookupIdMapGTExRgdId: t.procedure.input(z.object({ rgdId: z.int32() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLookupIdMapGenBankNucleotide: t.procedure.input(RGDIDListRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLookupIdMapGenBankNucleotideRgdId: t.procedure
    .input(z.object({ rgdId: z.int32() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLookupIdMapGenBankProtein: t.procedure.input(RGDIDListRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLookupIdMapGenBankProteinRgdId: t.procedure.input(z.object({ rgdId: z.int32() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLookupIdMapHGNC: t.procedure.input(RGDIDListRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLookupIdMapHGNCRgdId: t.procedure.input(z.object({ rgdId: z.int32() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLookupIdMapMGI: t.procedure.input(RGDIDListRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLookupIdMapMGIRgdId: t.procedure.input(z.object({ rgdId: z.int32() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLookupIdMapNCBIGene: t.procedure.input(RGDIDListRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLookupIdMapNCBIGeneRgdId: t.procedure.input(z.object({ rgdId: z.int32() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLookupIdMapUniProt: t.procedure.input(RGDIDListRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLookupIdMapUniProtRgdId: t.procedure.input(z.object({ rgdId: z.int32() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLookupMapsSpeciesTypeKey: t.procedure
    .input(z.object({ speciesTypeKey: z.int32() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLookupSpeciesTypeKeys: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLookupStandardUnitAccId: t.procedure.input(z.object({ accId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
