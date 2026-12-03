import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const entityRouter = t.router({
  getEntityV1: t.procedure
    .input(
      v.partial(
        v.object({
          entity_id: v.string(),
          entity_name: v.string(),
          entity_type: v.string(),
          app_token: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntityV1Relation: t.procedure
    .input(
      v.object({
        relation: v.picklist(['parent', 'child', 'sibling', 'peer']),
        entity_id: v.string(),
        variable_id: v.optional(v.string()),
        limit: v.optional(v.number(), 10),
        app_token: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
