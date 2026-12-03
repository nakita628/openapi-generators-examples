import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const numbersRouter = t.router({
  getNumbersBase: t.procedure
    .input(z.object({ number: z.int(), from: z.int().exactOptional(), to: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersBaseBinary: t.procedure
    .input(z.object({ number: z.int(), from: z.int().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersBaseHex: t.procedure
    .input(z.object({ number: z.int(), from: z.int().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersBaseOctal: t.procedure
    .input(z.object({ number: z.int(), from: z.int().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersCardinal: t.procedure
    .input(z.object({ number: z.int().exactOptional(), language: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersCurrency: t.procedure
    .input(z.object({ number: z.int().exactOptional(), language: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersFact: t.procedure.input(z.object({ number: z.int() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNumbersIsCube: t.procedure.input(z.object({ number: z.int().exactOptional() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNumbersIsPalindrome: t.procedure
    .input(z.object({ number: z.int().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersIsSquare: t.procedure.input(z.object({ number: z.int().exactOptional() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNumbersIsTriangle: t.procedure
    .input(z.object({ number: z.int().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersNod: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNumbersNumeralChinese: t.procedure
    .input(z.object({ number: z.int().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersNumeralEgyptian: t.procedure
    .input(z.object({ number: z.int().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersNumeralRoman: t.procedure
    .input(z.object({ number: z.int().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersOrdinal: t.procedure.input(z.object({ number: z.int().exactOptional() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNumbersPi: t.procedure
    .input(z.object({ from: z.int().exactOptional(), to: z.int().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersPrimeFactors: t.procedure
    .input(z.object({ number: z.int().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersPrimeIsFermatPrime: t.procedure
    .input(z.object({ number: z.int().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersPrimeIsFibonacciPrime: t.procedure
    .input(z.object({ number: z.int().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersPrimeIsMersennePrime: t.procedure
    .input(z.object({ number: z.int().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersPrimeIsPartitionPrime: t.procedure
    .input(z.object({ number: z.int().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersPrimeIsPellPrime: t.procedure
    .input(z.object({ number: z.int().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersPrimeIsPerfect: t.procedure
    .input(z.object({ number: z.int().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersPrimeIsPrime: t.procedure
    .input(z.object({ number: z.int().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersRandom: t.procedure
    .input(
      z.object({
        min: z.int().exactOptional(),
        max: z.int().exactOptional(),
        total: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
