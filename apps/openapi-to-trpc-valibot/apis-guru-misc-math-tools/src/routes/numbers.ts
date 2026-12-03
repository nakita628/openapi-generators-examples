import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const numbersRouter = t.router({
  getNumbersBase: t.procedure
    .input(
      v.object({
        number: v.pipe(v.number(), v.integer()),
        from: v.optional(v.pipe(v.number(), v.integer())),
        to: v.pipe(v.number(), v.integer()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersBaseBinary: t.procedure
    .input(
      v.object({
        number: v.pipe(v.number(), v.integer()),
        from: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersBaseHex: t.procedure
    .input(
      v.object({
        number: v.pipe(v.number(), v.integer()),
        from: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersBaseOctal: t.procedure
    .input(
      v.object({
        number: v.pipe(v.number(), v.integer()),
        from: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersCardinal: t.procedure
    .input(v.partial(v.object({ number: v.pipe(v.number(), v.integer()), language: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersCurrency: t.procedure
    .input(v.partial(v.object({ number: v.pipe(v.number(), v.integer()), language: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersFact: t.procedure
    .input(v.object({ number: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersIsCube: t.procedure
    .input(v.partial(v.object({ number: v.pipe(v.number(), v.integer()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersIsPalindrome: t.procedure
    .input(v.partial(v.object({ number: v.pipe(v.number(), v.integer()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersIsSquare: t.procedure
    .input(v.partial(v.object({ number: v.pipe(v.number(), v.integer()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersIsTriangle: t.procedure
    .input(v.partial(v.object({ number: v.pipe(v.number(), v.integer()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersNod: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNumbersNumeralChinese: t.procedure
    .input(v.partial(v.object({ number: v.pipe(v.number(), v.integer()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersNumeralEgyptian: t.procedure
    .input(v.partial(v.object({ number: v.pipe(v.number(), v.integer()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersNumeralRoman: t.procedure
    .input(v.partial(v.object({ number: v.pipe(v.number(), v.integer()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersOrdinal: t.procedure
    .input(v.partial(v.object({ number: v.pipe(v.number(), v.integer()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersPi: t.procedure
    .input(
      v.partial(
        v.object({ from: v.pipe(v.number(), v.integer()), to: v.pipe(v.number(), v.integer()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersPrimeFactors: t.procedure
    .input(v.partial(v.object({ number: v.pipe(v.number(), v.integer()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersPrimeIsFermatPrime: t.procedure
    .input(v.partial(v.object({ number: v.pipe(v.number(), v.integer()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersPrimeIsFibonacciPrime: t.procedure
    .input(v.partial(v.object({ number: v.pipe(v.number(), v.integer()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersPrimeIsMersennePrime: t.procedure
    .input(v.partial(v.object({ number: v.pipe(v.number(), v.integer()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersPrimeIsPartitionPrime: t.procedure
    .input(v.partial(v.object({ number: v.pipe(v.number(), v.integer()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersPrimeIsPellPrime: t.procedure
    .input(v.partial(v.object({ number: v.pipe(v.number(), v.integer()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersPrimeIsPerfect: t.procedure
    .input(v.partial(v.object({ number: v.pipe(v.number(), v.integer()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersPrimeIsPrime: t.procedure
    .input(v.partial(v.object({ number: v.pipe(v.number(), v.integer()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersRandom: t.procedure
    .input(
      v.partial(
        v.object({
          min: v.pipe(v.number(), v.integer()),
          max: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
