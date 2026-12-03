import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AppSchema, OCSMetaSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsUpdatenotificationApiApiVersionApplistNewVersion: t.procedure
    .input(z.object({ apiVersion: z.literal('v1').default('v1'), newVersion: z.string() }))
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ missing: z.array(AppSchema), available: z.array(AppSchema) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsUpdatenotificationApiApiVersionChangelogAppId: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        appId: z.string(),
        version: z.string().nullable().default(null).exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ appName: z.string(), content: z.string(), version: z.string() }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
