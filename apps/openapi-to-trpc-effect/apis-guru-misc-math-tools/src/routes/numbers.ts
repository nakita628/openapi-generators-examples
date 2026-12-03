import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const numbersRouter = t.router({
  getNumbersBase: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.Number.check(Schema.isInt()),
          from: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          to: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersBaseBinary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.Number.check(Schema.isInt()),
          from: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersBaseHex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.Number.check(Schema.isInt()),
          from: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersBaseOctal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.Number.check(Schema.isInt()),
          from: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersCardinal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          language: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersCurrency: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          language: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersFact: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ number: Schema.Number.check(Schema.isInt()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersIsCube: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ number: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersIsPalindrome: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ number: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersIsSquare: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ number: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersIsTriangle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ number: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersNod: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNumbersNumeralChinese: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ number: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersNumeralEgyptian: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ number: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersNumeralRoman: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ number: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersOrdinal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ number: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersPi: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          to: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersPrimeFactors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ number: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersPrimeIsFermatPrime: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ number: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersPrimeIsFibonacciPrime: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ number: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersPrimeIsMersennePrime: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ number: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersPrimeIsPartitionPrime: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ number: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersPrimeIsPellPrime: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ number: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersPrimeIsPerfect: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ number: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersPrimeIsPrime: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ number: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersRandom: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          min: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          max: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
