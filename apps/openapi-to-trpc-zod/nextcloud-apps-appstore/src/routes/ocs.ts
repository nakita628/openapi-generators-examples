import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OCSMetaSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsAppstoreApiV1AppsCategories: t.procedure
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.array(z.object({ id: z.string(), displayName: z.string() })),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppstoreApiV1Apps: t.procedure
    .input(z.object({ details: z.boolean().default(false).exactOptional() }))
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.array(
            z.object({
              id: z.string(),
              name: z.string(),
              groups: z.array(z.string()),
              internal: z.boolean(),
              isCompatible: z.boolean(),
              missingDependencies: z.array(z.string()).exactOptional(),
            }),
          ),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppstoreApiV1AppsEnable: t.procedure
    .input(
      z.object({
        appId: z.string().meta({ description: '- The app to enable' }),
        groups: z
          .array(z.string())
          .default([])
          .meta({ description: '- The groups to enable the app for' })
          .exactOptional(),
        force: z
          .boolean()
          .default(false)
          .meta({
            description:
              '- Whether to force enable the app even if Nextcloud version requirements are not met',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ update_required: z.boolean() }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppstoreApiV1AppsDisable: t.procedure
    .input(z.object({ appId: z.string().meta({ description: '- The app to disable' }) }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({}) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppstoreApiV1AppsUninstall: t.procedure
    .input(z.object({ appId: z.string().meta({ description: '- The app to uninstall' }) }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({}) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppstoreApiV1AppsUpdate: t.procedure
    .input(z.object({ appId: z.string().meta({ description: '- The app to update' }) }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({}) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppstoreApiV1BundlesEnable: t.procedure
    .input(z.object({ bundleId: z.string().meta({ description: '- The bundle to enable' }) }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({}) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
