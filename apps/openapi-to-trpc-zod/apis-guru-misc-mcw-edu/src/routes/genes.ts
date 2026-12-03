import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AnnotatedGeneRequestSchema, OrthologRequestSchema } from '../components'

const t = initTRPC.create()

export const genesRouter = t.router({
  getGenesAffyIdAffyIdSpeciesTypeKey: t.procedure
    .input(z.object({ affyId: z.string(), speciesTypeKey: z.int32() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenesAliasAliasSymbolSpeciesTypeKey: t.procedure
    .input(z.object({ aliasSymbol: z.string(), speciesTypeKey: z.int32() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenesAlleleRgdId: t.procedure.input(z.object({ rgdId: z.int32() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGenesAnnotation: t.procedure.input(AnnotatedGeneRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGenesAnnotationAccId: t.procedure.input(z.object({ accId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGenesAnnotationAccIdSpeciesTypeKey: t.procedure
    .input(z.object({ accId: z.string(), speciesTypeKey: z.int32() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenesKeywordKeywordSpeciesTypeKey: t.procedure
    .input(z.object({ keyword: z.string(), speciesTypeKey: z.int32() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenesMapMapKey: t.procedure.input(z.object({ mapKey: z.int32() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGenesMappedChrStartStopMapKey: t.procedure
    .input(
      z.object({
        chr: z.string(),
        start: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        stop: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        mapKey: z.int32(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGenesOrthologs: t.procedure.input(OrthologRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGenesOrthologsRgdId: t.procedure.input(z.object({ rgdId: z.int32() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGenesRegionChrStartStopMapKey: t.procedure
    .input(
      z.object({
        chr: z.string(),
        start: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        stop: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        mapKey: z.int32(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenesSpeciesSpeciesTypeKey: t.procedure
    .input(z.object({ speciesTypeKey: z.int32() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenesChrStartStopMapKey: t.procedure
    .input(
      z.object({
        chr: z.string(),
        start: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        stop: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        mapKey: z.int32(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenesRgdId: t.procedure.input(z.object({ rgdId: z.int32() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGenesSymbolSpeciesTypeKey: t.procedure
    .input(z.object({ symbol: z.string(), speciesTypeKey: z.int32() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
