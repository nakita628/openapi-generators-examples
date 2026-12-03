import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IdReadOnlySchema,
  PresenceSchema,
  ProximitySchema,
  ResponseEnvelopeSchema,
  TechnologySchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
} from '../components'

const t = initTRPC.create()

export const presencesRouter = t.router({
  getPresences: t.procedure
    .input(
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z.boolean().default(false).exactOptional(),
        limit: z.int().default(100).exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z.boolean().default(false).exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z.number().exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        item: IdReadOnlySchema.exactOptional(),
        location: IdReadOnlySchema.exactOptional(),
        proximity: ProximitySchema.exactOptional(),
        technology: TechnologySchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ResponseEnvelopeSchema,
        z.object({ results: z.array(PresenceSchema).exactOptional() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPresencesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(PresenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
