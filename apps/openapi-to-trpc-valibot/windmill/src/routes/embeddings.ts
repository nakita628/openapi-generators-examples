import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { HubScriptKindSchema } from '../components'

const t = initTRPC.create()

export const embeddingsRouter = t.router({
  getEmbeddingsQueryHubScripts: t.procedure
    .input(
      v.object({
        text: v.string(),
        kind: v.optional(v.string()),
        limit: v.optional(v.number()),
        app: v.optional(v.string()),
      }),
    )
    .output(
      v.array(
        v.object({
          ask_id: v.number(),
          id: v.number(),
          version_id: v.number(),
          summary: v.string(),
          description: v.optional(v.string()),
          app: v.string(),
          kind: HubScriptKindSchema,
          score: v.number(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
