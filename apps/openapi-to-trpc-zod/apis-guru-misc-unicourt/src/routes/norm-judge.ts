import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AssociatedNormAttorneyResponseSchema,
  AssociatedNormLawFirmResponseSchema,
  AssociatedNormPartyResponseSchema,
  NormJudgeSchema,
} from '../components'

const t = initTRPC.create()

export const normJudgeRouter = t.router({
  getNormJudgeNormJudgeId: t.procedure
    .input(z.object({ normJudgeId: z.string().length(18) }))
    .output(NormJudgeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormJudgeNormJudgeIdAssociatedNormAttorneys: t.procedure
    .input(
      z.object({
        normJudgeId: z.string().length(18),
        q: z.string().max(2048).exactOptional(),
        pageNumber: z.int().min(1),
      }),
    )
    .output(AssociatedNormAttorneyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormJudgeNormJudgeIdAssociatedNormLawFirms: t.procedure
    .input(
      z.object({
        normJudgeId: z.string().length(18),
        q: z.string().max(2048).exactOptional(),
        pageNumber: z.int().min(1),
      }),
    )
    .output(AssociatedNormLawFirmResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormJudgeNormJudgeIdAssociatedNormParties: t.procedure
    .input(
      z.object({
        normJudgeId: z.string().length(18),
        q: z.string().max(2048).exactOptional(),
        pageNumber: z.int().min(1),
      }),
    )
    .output(AssociatedNormPartyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
