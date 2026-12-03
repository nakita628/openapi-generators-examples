import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const entityRouter = t.router({
  getEntityV1: t.procedure
    .input(
      z.object({
        entity_id: z.string().exactOptional(),
        entity_name: z.string().exactOptional(),
        entity_type: z.string().exactOptional(),
        app_token: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntityV1Relation: t.procedure
    .input(
      z.object({
        relation: z.enum(['parent', 'child', 'sibling', 'peer']),
        entity_id: z.string(),
        variable_id: z.string().exactOptional(),
        limit: z.number().default(10).exactOptional(),
        app_token: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
