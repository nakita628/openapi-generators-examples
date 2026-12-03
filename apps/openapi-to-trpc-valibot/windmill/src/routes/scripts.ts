import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { HubScriptKindSchema } from '../components'

const t = initTRPC.create()

export const scriptsRouter = t.router({
  getScriptsHubGetPath: t.procedure.input(v.object({ path: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getScriptsHubGetFullPath: t.procedure
    .input(v.object({ path: v.string() }))
    .output(
      v.object({
        content: v.string(),
        lockfile: v.optional(v.string()),
        schema: v.optional(v.any()),
        language: v.string(),
        summary: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsHubPickPath: t.procedure
    .input(v.object({ path: v.string() }))
    .output(v.object({ success: v.boolean() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsHubTop: t.procedure
    .input(v.partial(v.object({ limit: v.number(), app: v.string(), kind: v.string() })))
    .output(
      v.partial(
        v.object({
          asks: v.array(
            v.object({
              id: v.number(),
              ask_id: v.number(),
              summary: v.string(),
              description: v.optional(v.nullable(v.string())),
              app: v.string(),
              version_id: v.number(),
              kind: HubScriptKindSchema,
              votes: v.number(),
              views: v.number(),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
