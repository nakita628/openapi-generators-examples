import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      v.object({
        speciesTypeKey: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        dateYYYYMMDD: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      v.object({
        speciesTypeKey: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        dateYYYYMMDD: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      v.object({
        speciesTypeKey: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        dateYYYYMMDD: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      v.object({
        speciesTypeKey: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        dateYYYYMMDD: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      v.object({
        speciesTypeKey: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        dateYYYYMMDD: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDD: t.procedure
    .input(
      v.object({
        speciesTypeKey: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        objectKey: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        dateYYYYMMDD: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      v.object({
        speciesTypeKey: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        dateYYYYMMDD: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      v.object({
        speciesTypeKey: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        dateYYYYMMDD: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      v.object({
        speciesTypeKey: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        dateYYYYMMDD: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      v.object({
        speciesTypeKey: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        dateYYYYMMDD: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      v.object({
        speciesTypeKey: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        dateYYYYMMDD: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountXdbSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      v.object({
        speciesTypeKey: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        dateYYYYMMDD: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      v.object({
        speciesTypeKey: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        dateFromYYYYMMDD: v.string(),
        dateToYYYYMMDD: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      v.object({
        speciesTypeKey: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        dateFromYYYYMMDD: v.string(),
        dateToYYYYMMDD: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      v.object({
        speciesTypeKey: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        dateFromYYYYMMDD: v.string(),
        dateToYYYYMMDD: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      v.object({
        speciesTypeKey: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        dateFromYYYYMMDD: v.string(),
        dateToYYYYMMDD: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      v.object({
        speciesTypeKey: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        dateFromYYYYMMDD: v.string(),
        dateToYYYYMMDD: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      v.object({
        speciesTypeKey: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        objectKey: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        dateFromYYYYMMDD: v.string(),
        dateToYYYYMMDD: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      v.object({
        speciesTypeKey: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        dateFromYYYYMMDD: v.string(),
        dateToYYYYMMDD: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      v.object({
        speciesTypeKey: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        dateFromYYYYMMDD: v.string(),
        dateToYYYYMMDD: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      v.object({
        speciesTypeKey: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        dateFromYYYYMMDD: v.string(),
        dateToYYYYMMDD: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      v.object({
        speciesTypeKey: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        dateFromYYYYMMDD: v.string(),
        dateToYYYYMMDD: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      v.object({
        speciesTypeKey: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        dateFromYYYYMMDD: v.string(),
        dateToYYYYMMDD: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      v.object({
        speciesTypeKey: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        dateFromYYYYMMDD: v.string(),
        dateToYYYYMMDD: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsTermAccIdFilterAccId: t.procedure
    .input(v.object({ accId: v.string(), filterAccId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
