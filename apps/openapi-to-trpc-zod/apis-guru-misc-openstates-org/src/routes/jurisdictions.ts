import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  JurisdictionClassificationSchema,
  JurisdictionIncludeSchema,
  JurisdictionListSchema,
  JurisdictionSchema,
} from '../components'

const t = initTRPC.create()

export const jurisdictionsRouter = t.router({
  getJurisdictions: t.procedure
    .input(
      z.object({
        classification: JurisdictionClassificationSchema.meta({
          description: 'Filter returned jurisdictions by type.',
        }).exactOptional(),
        include: z
          .array(JurisdictionIncludeSchema)
          .default([])
          .meta({ description: 'Additional information to include in response.' })
          .exactOptional(),
        page: z.int().default(1).exactOptional(),
        per_page: z.int().default(52).exactOptional(),
        apikey: z.string().exactOptional(),
      }),
    )
    .output(JurisdictionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJurisdictionsJurisdictionId: t.procedure
    .input(
      z.object({
        jurisdiction_id: z.string(),
        include: z
          .array(JurisdictionIncludeSchema)
          .default([])
          .meta({ description: 'Additional includes for the Jurisdiction response.' })
          .exactOptional(),
        apikey: z.string().exactOptional(),
      }),
    )
    .output(JurisdictionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
