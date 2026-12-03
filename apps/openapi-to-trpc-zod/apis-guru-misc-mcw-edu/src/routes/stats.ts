import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(z.object({ speciesTypeKey: z.int32(), dateYYYYMMDD: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(z.object({ speciesTypeKey: z.int32(), dateYYYYMMDD: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(z.object({ speciesTypeKey: z.int32(), dateYYYYMMDD: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(z.object({ speciesTypeKey: z.int32(), dateYYYYMMDD: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(z.object({ speciesTypeKey: z.int32(), dateYYYYMMDD: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDD: t.procedure
    .input(z.object({ speciesTypeKey: z.int32(), objectKey: z.int32(), dateYYYYMMDD: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(z.object({ speciesTypeKey: z.int32(), dateYYYYMMDD: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(z.object({ speciesTypeKey: z.int32(), dateYYYYMMDD: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(z.object({ speciesTypeKey: z.int32(), dateYYYYMMDD: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(z.object({ speciesTypeKey: z.int32(), dateYYYYMMDD: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(z.object({ speciesTypeKey: z.int32(), dateYYYYMMDD: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountXdbSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(z.object({ speciesTypeKey: z.int32(), dateYYYYMMDD: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      z.object({
        speciesTypeKey: z.int32(),
        dateFromYYYYMMDD: z.string(),
        dateToYYYYMMDD: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      z.object({
        speciesTypeKey: z.int32(),
        dateFromYYYYMMDD: z.string(),
        dateToYYYYMMDD: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      z.object({
        speciesTypeKey: z.int32(),
        dateFromYYYYMMDD: z.string(),
        dateToYYYYMMDD: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      z.object({
        speciesTypeKey: z.int32(),
        dateFromYYYYMMDD: z.string(),
        dateToYYYYMMDD: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      z.object({
        speciesTypeKey: z.int32(),
        dateFromYYYYMMDD: z.string(),
        dateToYYYYMMDD: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      z.object({
        speciesTypeKey: z.int32(),
        objectKey: z.int32(),
        dateFromYYYYMMDD: z.string(),
        dateToYYYYMMDD: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      z.object({
        speciesTypeKey: z.int32(),
        dateFromYYYYMMDD: z.string(),
        dateToYYYYMMDD: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      z.object({
        speciesTypeKey: z.int32(),
        dateFromYYYYMMDD: z.string(),
        dateToYYYYMMDD: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      z.object({
        speciesTypeKey: z.int32(),
        dateFromYYYYMMDD: z.string(),
        dateToYYYYMMDD: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      z.object({
        speciesTypeKey: z.int32(),
        dateFromYYYYMMDD: z.string(),
        dateToYYYYMMDD: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      z.object({
        speciesTypeKey: z.int32(),
        dateFromYYYYMMDD: z.string(),
        dateToYYYYMMDD: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      z.object({
        speciesTypeKey: z.int32(),
        dateFromYYYYMMDD: z.string(),
        dateToYYYYMMDD: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsTermAccIdFilterAccId: t.procedure
    .input(z.object({ accId: z.string(), filterAccId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
