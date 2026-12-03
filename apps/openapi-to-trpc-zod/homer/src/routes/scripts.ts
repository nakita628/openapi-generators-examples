import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        'page[limit]': z.int().min(1).max(1000).exactOptional(),
        'filter[profile]': z.string().exactOptional(),
        'filter[type]': z.string().exactOptional(),
      }),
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
    .input(z.object({ scriptId: z.string() }))
    .output(HepScriptResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScriptsScriptId: t.procedure
    .input(
      z.object({
        scriptId: z.string(),
        guid: z.string().exactOptional(),
        profile: z.string().exactOptional(),
        hep_alias: z.string().exactOptional(),
        type: z.string().exactOptional(),
        hepid: z.int().exactOptional(),
        status: z.boolean().exactOptional(),
        script: z.string().exactOptional(),
      }),
    )
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScriptsScriptId: t.procedure.input(z.object({ scriptId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
