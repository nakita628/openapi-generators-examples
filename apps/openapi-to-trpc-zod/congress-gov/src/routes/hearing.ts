import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { HearingDetailSchema, HearingsSchema } from '../components'

const t = initTRPC.create()

export const hearingRouter = t.router({
  getHearing: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(HearingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHearingCongress: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(HearingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHearingCongressChamber: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        chamber: z.enum(['house', 'senate', 'joint']),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(HearingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHearingCongressChamberJacketNumber: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        chamber: z.enum(['house', 'senate', 'joint']),
        jacketNumber: z.int(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(HearingDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
