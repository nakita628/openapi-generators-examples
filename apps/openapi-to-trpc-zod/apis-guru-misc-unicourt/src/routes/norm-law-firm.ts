import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ normLawFirmId: z.string().length(18) }))
    .output(NormLawFirmSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormLawFirmNormLawFirmIdAssociatedNormAttorneys: t.procedure
    .input(
      z.object({
        normLawFirmId: z.string().length(18),
        q: z.string().max(2048).exactOptional(),
        pageNumber: z.int().min(1),
      }),
    )
    .output(AssociatedNormAttorneyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormLawFirmNormLawFirmIdAssociatedNormJudges: t.procedure
    .input(
      z.object({
        normLawFirmId: z.string().length(18),
        q: z.string().max(2048).exactOptional(),
        pageNumber: z.int().min(1),
      }),
    )
    .output(AssociatedNormJudgeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormLawFirmNormLawFirmIdAssociatedNormParties: t.procedure
    .input(
      z.object({
        normLawFirmId: z.string().length(18),
        q: z.string().max(2048).exactOptional(),
        pageNumber: z.int().min(1),
      }),
    )
    .output(AssociatedNormPartyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormLawFirmNormLawFirmIdCaseCountAnalyticsByOpposingNormLawFirm: t.procedure
    .input(
      z.object({
        normLawFirmId: z.string().length(18),
        q: z.string().max(2048).exactOptional(),
        pageNumber: z.int().min(1),
      }),
    )
    .output(CaseCountAnalyticsByNormLawFirmResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
