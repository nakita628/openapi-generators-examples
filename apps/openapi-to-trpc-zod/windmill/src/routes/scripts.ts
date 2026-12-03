import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { HubScriptKindSchema } from '../components'

const t = initTRPC.create()

export const scriptsRouter = t.router({
  getScriptsHubGetPath: t.procedure.input(z.object({ path: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getScriptsHubGetFullPath: t.procedure
    .input(z.object({ path: z.string() }))
    .output(
      z.object({
        content: z.string(),
        lockfile: z.string().exactOptional(),
        schema: z.any().exactOptional(),
        language: z.string(),
        summary: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsHubPickPath: t.procedure
    .input(z.object({ path: z.string() }))
    .output(z.object({ success: z.boolean() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsHubTop: t.procedure
    .input(
      z.object({
        limit: z.number().exactOptional(),
        app: z.string().exactOptional(),
        kind: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        asks: z
          .array(
            z.object({
              id: z.number(),
              ask_id: z.number(),
              summary: z.string(),
              description: z.string().nullable().exactOptional(),
              app: z.string(),
              version_id: z.number(),
              kind: HubScriptKindSchema,
              votes: z.number(),
              views: z.number(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
