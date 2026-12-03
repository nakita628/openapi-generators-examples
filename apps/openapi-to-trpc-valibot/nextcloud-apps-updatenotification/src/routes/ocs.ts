import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AppSchema, OCSMetaSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsUpdatenotificationApiApiVersionApplistNewVersion: t.procedure
    .input(v.object({ apiVersion: v.optional(v.literal('v1'), 'v1'), newVersion: v.string() }))
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ missing: v.array(AppSchema), available: v.array(AppSchema) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsUpdatenotificationApiApiVersionChangelogAppId: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        appId: v.string(),
        version: v.optional(v.nullable(v.string()), null),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ appName: v.string(), content: v.string(), version: v.string() }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
