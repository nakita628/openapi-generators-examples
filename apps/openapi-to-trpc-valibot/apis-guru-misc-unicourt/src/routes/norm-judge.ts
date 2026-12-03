import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AssociatedNormAttorneyResponseSchema,
  AssociatedNormLawFirmResponseSchema,
  AssociatedNormPartyResponseSchema,
  NormJudgeSchema,
} from '../components'

const t = initTRPC.create()

export const normJudgeRouter = t.router({
  getNormJudgeNormJudgeId: t.procedure
    .input(v.object({ normJudgeId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(NormJudgeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormJudgeNormJudgeIdAssociatedNormAttorneys: t.procedure
    .input(
      v.object({
        normJudgeId: v.pipe(v.string(), v.codePoints(18)),
        q: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        pageNumber: v.pipe(v.number(), v.integer(), v.minValue(1)),
      }),
    )
    .output(AssociatedNormAttorneyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormJudgeNormJudgeIdAssociatedNormLawFirms: t.procedure
    .input(
      v.object({
        normJudgeId: v.pipe(v.string(), v.codePoints(18)),
        q: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        pageNumber: v.pipe(v.number(), v.integer(), v.minValue(1)),
      }),
    )
    .output(AssociatedNormLawFirmResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormJudgeNormJudgeIdAssociatedNormParties: t.procedure
    .input(
      v.object({
        normJudgeId: v.pipe(v.string(), v.codePoints(18)),
        q: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        pageNumber: v.pipe(v.number(), v.integer(), v.minValue(1)),
      }),
    )
    .output(AssociatedNormPartyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
