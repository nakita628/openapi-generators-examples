import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        classification: v.optional(
          v.pipe(
            JurisdictionClassificationSchema,
            v.description('Filter returned jurisdictions by type.'),
          ),
        ),
        include: v.pipe(
          v.optional(v.array(JurisdictionIncludeSchema), []),
          v.description('Additional information to include in response.'),
        ),
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer()), 52),
        apikey: v.optional(v.string()),
      }),
    )
    .output(JurisdictionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJurisdictionsJurisdictionId: t.procedure
    .input(
      v.object({
        jurisdiction_id: v.string(),
        include: v.pipe(
          v.optional(v.array(JurisdictionIncludeSchema), []),
          v.description('Additional includes for the Jurisdiction response.'),
        ),
        apikey: v.optional(v.string()),
      }),
    )
    .output(JurisdictionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
