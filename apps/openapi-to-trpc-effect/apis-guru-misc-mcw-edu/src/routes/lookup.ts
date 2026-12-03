import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RGDIDListRequestSchema } from '../components'

const t = initTRPC.create()

export const lookupRouter = t.router({
  getLookupGeneTypes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLookupIdMapEnsemblGene: t.procedure
    .input(Schema.toStandardSchemaV1(RGDIDListRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLookupIdMapEnsemblGeneRgdId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ rgdId: Schema.Number.check(Schema.isInt32()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLookupIdMapEnsemblProtein: t.procedure
    .input(Schema.toStandardSchemaV1(RGDIDListRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLookupIdMapEnsemblProteinRgdId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ rgdId: Schema.Number.check(Schema.isInt32()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLookupIdMapEnsemblTranscript: t.procedure
    .input(Schema.toStandardSchemaV1(RGDIDListRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLookupIdMapEnsemblTranscriptRgdId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ rgdId: Schema.Number.check(Schema.isInt32()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLookupIdMapGTEx: t.procedure
    .input(Schema.toStandardSchemaV1(RGDIDListRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLookupIdMapGTExRgdId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ rgdId: Schema.Number.check(Schema.isInt32()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLookupIdMapGenBankNucleotide: t.procedure
    .input(Schema.toStandardSchemaV1(RGDIDListRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLookupIdMapGenBankNucleotideRgdId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ rgdId: Schema.Number.check(Schema.isInt32()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLookupIdMapGenBankProtein: t.procedure
    .input(Schema.toStandardSchemaV1(RGDIDListRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLookupIdMapGenBankProteinRgdId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ rgdId: Schema.Number.check(Schema.isInt32()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLookupIdMapHGNC: t.procedure
    .input(Schema.toStandardSchemaV1(RGDIDListRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLookupIdMapHGNCRgdId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ rgdId: Schema.Number.check(Schema.isInt32()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLookupIdMapMGI: t.procedure
    .input(Schema.toStandardSchemaV1(RGDIDListRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLookupIdMapMGIRgdId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ rgdId: Schema.Number.check(Schema.isInt32()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLookupIdMapNCBIGene: t.procedure
    .input(Schema.toStandardSchemaV1(RGDIDListRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLookupIdMapNCBIGeneRgdId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ rgdId: Schema.Number.check(Schema.isInt32()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLookupIdMapUniProt: t.procedure
    .input(Schema.toStandardSchemaV1(RGDIDListRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLookupIdMapUniProtRgdId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ rgdId: Schema.Number.check(Schema.isInt32()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLookupMapsSpeciesTypeKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ speciesTypeKey: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLookupSpeciesTypeKeys: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLookupStandardUnitAccId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ accId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
