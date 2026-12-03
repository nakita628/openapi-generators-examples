import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ normAttorneyId: z.string().length(18) }))
    .output(NormAttorneySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormAttorneyNormAttorneyIdAssociatedNormJudges: t.procedure
    .input(
      z.object({
        normAttorneyId: z.string().length(18),
        q: z.string().max(2048).exactOptional(),
        pageNumber: z.int().min(1),
      }),
    )
    .output(AssociatedNormJudgeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormAttorneyNormAttorneyIdAssociatedNormLawFirms: t.procedure
    .input(
      z.object({
        normAttorneyId: z.string().length(18),
        q: z.string().max(2048).exactOptional(),
        pageNumber: z.int().min(1),
      }),
    )
    .output(AssociatedNormLawFirmResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormAttorneyNormAttorneyIdAssociatedNormParties: t.procedure
    .input(
      z.object({
        normAttorneyId: z.string().length(18),
        q: z.string().max(2048).exactOptional(),
        pageNumber: z.int().min(1),
      }),
    )
    .output(AssociatedNormPartyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormAttorneyNormAttorneyIdCaseCountAnalyticsByOpposingNormAttorney: t.procedure
    .input(
      z.object({
        normAttorneyId: z.string().length(18),
        q: z.string().max(2048).exactOptional(),
        pageNumber: z.int().min(1),
      }),
    )
    .output(CaseCountAnalyticsByNormAttorneyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
