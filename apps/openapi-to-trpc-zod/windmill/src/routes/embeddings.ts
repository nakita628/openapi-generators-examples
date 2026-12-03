import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { HubScriptKindSchema } from '../components'

const t = initTRPC.create()

export const embeddingsRouter = t.router({
  getEmbeddingsQueryHubScripts: t.procedure
    .input(
      z.object({
        text: z.string(),
        kind: z.string().exactOptional(),
        limit: z.number().exactOptional(),
        app: z.string().exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          ask_id: z.number(),
          id: z.number(),
          version_id: z.number(),
          summary: z.string(),
          description: z.string().exactOptional(),
          app: z.string(),
          kind: HubScriptKindSchema,
          score: z.number(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
