import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AssociatedNormJudgeResponseSchema,
  AssociatedNormLawFirmResponseSchema,
  AssociatedNormPartyResponseSchema,
  CaseCountAnalyticsByNormAttorneyResponseSchema,
  NormAttorneySchema,
} from '../components'

const t = initTRPC.create()

export const normAttorneyRouter = t.router({
  getNormAttorneyNormAttorneyId: t.procedure
    .input(v.object({ normAttorneyId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(NormAttorneySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormAttorneyNormAttorneyIdAssociatedNormJudges: t.procedure
    .input(
      v.object({
        normAttorneyId: v.pipe(v.string(), v.codePoints(18)),
        q: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        pageNumber: v.pipe(v.number(), v.integer(), v.minValue(1)),
      }),
    )
    .output(AssociatedNormJudgeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormAttorneyNormAttorneyIdAssociatedNormLawFirms: t.procedure
    .input(
      v.object({
        normAttorneyId: v.pipe(v.string(), v.codePoints(18)),
        q: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        pageNumber: v.pipe(v.number(), v.integer(), v.minValue(1)),
      }),
    )
    .output(AssociatedNormLawFirmResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormAttorneyNormAttorneyIdAssociatedNormParties: t.procedure
    .input(
      v.object({
        normAttorneyId: v.pipe(v.string(), v.codePoints(18)),
        q: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        pageNumber: v.pipe(v.number(), v.integer(), v.minValue(1)),
      }),
    )
    .output(AssociatedNormPartyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormAttorneyNormAttorneyIdCaseCountAnalyticsByOpposingNormAttorney: t.procedure
    .input(
      v.object({
        normAttorneyId: v.pipe(v.string(), v.codePoints(18)),
        q: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        pageNumber: v.pipe(v.number(), v.integer(), v.minValue(1)),
      }),
    )
    .output(CaseCountAnalyticsByNormAttorneyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
