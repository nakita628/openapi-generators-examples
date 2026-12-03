import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OCSMetaSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsAppstoreApiV1AppsCategories: t.procedure
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.array(v.object({ id: v.string(), displayName: v.string() })),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppstoreApiV1Apps: t.procedure
    .input(v.object({ details: v.optional(v.boolean(), false) }))
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.array(
            v.object({
              id: v.string(),
              name: v.string(),
              groups: v.array(v.string()),
              internal: v.boolean(),
              isCompatible: v.boolean(),
              missingDependencies: v.optional(v.array(v.string())),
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
      v.object({
        appId: v.pipe(v.string(), v.description('- The app to enable')),
        groups: v.pipe(
          v.optional(v.array(v.string()), []),
          v.description('- The groups to enable the app for'),
        ),
        force: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            '- Whether to force enable the app even if Nextcloud version requirements are not met',
          ),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ update_required: v.boolean() }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppstoreApiV1AppsDisable: t.procedure
    .input(v.object({ appId: v.pipe(v.string(), v.description('- The app to disable')) }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({}) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppstoreApiV1AppsUninstall: t.procedure
    .input(v.object({ appId: v.pipe(v.string(), v.description('- The app to uninstall')) }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({}) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppstoreApiV1AppsUpdate: t.procedure
    .input(v.object({ appId: v.pipe(v.string(), v.description('- The app to update')) }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({}) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppstoreApiV1BundlesEnable: t.procedure
    .input(v.object({ bundleId: v.pipe(v.string(), v.description('- The bundle to enable')) }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({}) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
