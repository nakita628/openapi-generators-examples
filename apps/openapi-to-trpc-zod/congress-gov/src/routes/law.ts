import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LawNumberSchema, LawSchema } from '../components'

const t = initTRPC.create()

export const lawRouter = t.router({
  getLawCongress: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(LawSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLawCongressLawType: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        lawType: z.string(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(LawSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLawCongressLawTypeLawNumber: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        lawType: z.string(),
        lawNumber: z.int(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(LawNumberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
