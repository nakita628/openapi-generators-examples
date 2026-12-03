import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ScriptCborSchema,
  ScriptDatumCborSchema,
  ScriptDatumSchema,
  ScriptJsonSchema,
  ScriptRedeemersSchema,
  ScriptSchema,
  ScriptUtxosSchema,
  ScriptsSchema,
} from '../components'

const t = initTRPC.create()

export const scriptsRouter = t.router({
  getScripts: t.procedure
    .input(
      z.object({
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(ScriptsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsScriptHash: t.procedure
    .input(z.object({ script_hash: z.string() }))
    .output(ScriptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsScriptHashJson: t.procedure
    .input(z.object({ script_hash: z.string() }))
    .output(ScriptJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsScriptHashCbor: t.procedure
    .input(z.object({ script_hash: z.string() }))
    .output(ScriptCborSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsScriptHashRedeemers: t.procedure
    .input(
      z.object({
        script_hash: z.string(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(ScriptRedeemersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsScriptHashUtxos: t.procedure
    .input(
      z.object({
        script_hash: z.string(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(ScriptUtxosSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsDatumDatumHash: t.procedure
    .input(z.object({ datum_hash: z.string() }))
    .output(ScriptDatumSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsDatumDatumHashCbor: t.procedure
    .input(z.object({ datum_hash: z.string() }))
    .output(ScriptDatumCborSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
