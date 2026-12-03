import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
          dateYYYYMMDD: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
          dateYYYYMMDD: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
          dateYYYYMMDD: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
          dateYYYYMMDD: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
          dateYYYYMMDD: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDD: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
          objectKey: Schema.Number.check(Schema.isInt32()),
          dateYYYYMMDD: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
          dateYYYYMMDD: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
          dateYYYYMMDD: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
          dateYYYYMMDD: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
          dateYYYYMMDD: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
          dateYYYYMMDD: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountXdbSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
          dateYYYYMMDD: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
          dateFromYYYYMMDD: Schema.String,
          dateToYYYYMMDD: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
          dateFromYYYYMMDD: Schema.String,
          dateToYYYYMMDD: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
          dateFromYYYYMMDD: Schema.String,
          dateToYYYYMMDD: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
          dateFromYYYYMMDD: Schema.String,
          dateToYYYYMMDD: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
          dateFromYYYYMMDD: Schema.String,
          dateToYYYYMMDD: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
          objectKey: Schema.Number.check(Schema.isInt32()),
          dateFromYYYYMMDD: Schema.String,
          dateToYYYYMMDD: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
          dateFromYYYYMMDD: Schema.String,
          dateToYYYYMMDD: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
          dateFromYYYYMMDD: Schema.String,
          dateToYYYYMMDD: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
          dateFromYYYYMMDD: Schema.String,
          dateToYYYYMMDD: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
          dateFromYYYYMMDD: Schema.String,
          dateToYYYYMMDD: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
          dateFromYYYYMMDD: Schema.String,
          dateToYYYYMMDD: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
          dateFromYYYYMMDD: Schema.String,
          dateToYYYYMMDD: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsTermAccIdFilterAccId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ accId: Schema.String, filterAccId: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
