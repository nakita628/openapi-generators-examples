import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AssociatedNormAttorneyResponseSchema,
  AssociatedNormJudgeResponseSchema,
  AssociatedNormLawFirmResponseSchema,
  CaseCountAnalyticsByNormPartyResponseSchema,
  NormPartySchema,
} from '../components'

const t = initTRPC.create()

export const normPartyRouter = t.router({
  getNormPartyNormPartyId: t.procedure
    .input(v.object({ normPartyId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(NormPartySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormPartyNormPartyIdAssociatedNormAttorneys: t.procedure
    .input(
      v.object({
        normPartyId: v.pipe(v.string(), v.codePoints(18)),
        q: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        pageNumber: v.pipe(v.number(), v.integer(), v.minValue(1)),
      }),
    )
    .output(AssociatedNormAttorneyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormPartyNormPartyIdAssociatedNormJudges: t.procedure
    .input(
      v.object({
        normPartyId: v.pipe(v.string(), v.codePoints(18)),
        q: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        pageNumber: v.pipe(v.number(), v.integer(), v.minValue(1)),
      }),
    )
    .output(AssociatedNormJudgeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormPartyNormPartyIdAssociatedNormLawFirms: t.procedure
    .input(
      v.object({
        normPartyId: v.pipe(v.string(), v.codePoints(18)),
        q: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        pageNumber: v.pipe(v.number(), v.integer(), v.minValue(1)),
      }),
    )
    .output(AssociatedNormLawFirmResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormPartyNormPartyIdCaseCountAnalyticsByOpposingNormParty: t.procedure
    .input(
      v.object({
        normPartyId: v.pipe(v.string(), v.codePoints(18)),
        q: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        pageNumber: v.pipe(v.number(), v.integer(), v.minValue(1)),
      }),
    )
    .output(CaseCountAnalyticsByNormPartyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
