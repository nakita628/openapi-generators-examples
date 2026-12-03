import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  HepScriptListResponseSchema,
  HepScriptResponseSchema,
  HepScriptUpsertSchema,
  IdResponseSchema,
} from '../components'

const t = initTRPC.create()

export const scriptsRouter = t.router({
  getScripts: t.procedure
    .input(
      v.partial(
        v.object({
          'page[limit]': v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          'filter[profile]': v.string(),
          'filter[type]': v.string(),
        }),
      ),
    )
    .output(HepScriptListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScripts: t.procedure
    .input(HepScriptUpsertSchema)
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsScriptId: t.procedure
    .input(v.object({ scriptId: v.string() }))
    .output(HepScriptResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScriptsScriptId: t.procedure
    .input(
      v.object({
        scriptId: v.string(),
        guid: v.optional(v.string()),
        profile: v.optional(v.string()),
        hep_alias: v.optional(v.string()),
        type: v.optional(v.string()),
        hepid: v.optional(v.pipe(v.number(), v.integer())),
        status: v.optional(v.boolean()),
        script: v.optional(v.string()),
      }),
    )
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScriptsScriptId: t.procedure.input(v.object({ scriptId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
