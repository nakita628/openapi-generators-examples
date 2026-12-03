import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ normPartyId: z.string().length(18) }))
    .output(NormPartySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormPartyNormPartyIdAssociatedNormAttorneys: t.procedure
    .input(
      z.object({
        normPartyId: z.string().length(18),
        q: z.string().max(2048).exactOptional(),
        pageNumber: z.int().min(1),
      }),
    )
    .output(AssociatedNormAttorneyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormPartyNormPartyIdAssociatedNormJudges: t.procedure
    .input(
      z.object({
        normPartyId: z.string().length(18),
        q: z.string().max(2048).exactOptional(),
        pageNumber: z.int().min(1),
      }),
    )
    .output(AssociatedNormJudgeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormPartyNormPartyIdAssociatedNormLawFirms: t.procedure
    .input(
      z.object({
        normPartyId: z.string().length(18),
        q: z.string().max(2048).exactOptional(),
        pageNumber: z.int().min(1),
      }),
    )
    .output(AssociatedNormLawFirmResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormPartyNormPartyIdCaseCountAnalyticsByOpposingNormParty: t.procedure
    .input(
      z.object({
        normPartyId: z.string().length(18),
        q: z.string().max(2048).exactOptional(),
        pageNumber: z.int().min(1),
      }),
    )
    .output(CaseCountAnalyticsByNormPartyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
