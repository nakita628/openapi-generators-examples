import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AssociatedNormAttorneyResponseSchema,
  AssociatedNormJudgeResponseSchema,
  AssociatedNormPartyResponseSchema,
  CaseCountAnalyticsByNormLawFirmResponseSchema,
  NormLawFirmSchema,
} from '../components'

const t = initTRPC.create()

export const normLawFirmRouter = t.router({
  getNormLawFirmNormLawFirmId: t.procedure
    .input(v.object({ normLawFirmId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(NormLawFirmSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormLawFirmNormLawFirmIdAssociatedNormAttorneys: t.procedure
    .input(
      v.object({
        normLawFirmId: v.pipe(v.string(), v.codePoints(18)),
        q: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        pageNumber: v.pipe(v.number(), v.integer(), v.minValue(1)),
      }),
    )
    .output(AssociatedNormAttorneyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormLawFirmNormLawFirmIdAssociatedNormJudges: t.procedure
    .input(
      v.object({
        normLawFirmId: v.pipe(v.string(), v.codePoints(18)),
        q: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        pageNumber: v.pipe(v.number(), v.integer(), v.minValue(1)),
      }),
    )
    .output(AssociatedNormJudgeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormLawFirmNormLawFirmIdAssociatedNormParties: t.procedure
    .input(
      v.object({
        normLawFirmId: v.pipe(v.string(), v.codePoints(18)),
        q: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        pageNumber: v.pipe(v.number(), v.integer(), v.minValue(1)),
      }),
    )
    .output(AssociatedNormPartyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormLawFirmNormLawFirmIdCaseCountAnalyticsByOpposingNormLawFirm: t.procedure
    .input(
      v.object({
        normLawFirmId: v.pipe(v.string(), v.codePoints(18)),
        q: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        pageNumber: v.pipe(v.number(), v.integer(), v.minValue(1)),
      }),
    )
    .output(CaseCountAnalyticsByNormLawFirmResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
