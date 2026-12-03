import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const appsRouter = t.router({
  getApps: t.procedure
    .input(
      v.partial(
        v.object({
          query: v.string(),
          sort: v.string(),
          pageNumber: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
          userId: v.string(),
          isOwner: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApps: t.procedure
    .input(
      v.object({
        developerId: v.string(),
        name: v.string(),
        type: v.optional(v.string()),
        model: v.optional(v.string()),
        customData: v.optional(v.string()),
        attributes: v.optional(v.string()),
        restrict: v.optional(v.string()),
        allow: v.optional(v.string()),
        access: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsBySafeNameSafeName: t.procedure
    .input(
      v.object({
        safeName: v.string(),
        userId: v.optional(v.string()),
        trackViews: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsTextSearch: t.procedure
    .input(
      v.object({
        query: v.optional(v.string()),
        text: v.string(),
        fields: v.string(),
        pageNumber: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        userId: v.optional(v.string()),
        isOwned: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsVersions: t.procedure
    .input(
      v.partial(
        v.object({
          query: v.string(),
          sort: v.string(),
          pageNumber: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
          developerId: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppId: t.procedure
    .input(
      v.object({
        appId: v.string(),
        userId: v.optional(v.string()),
        trackViews: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppId: t.procedure
    .input(v.object({ appId: v.string(), developerId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdLive: t.procedure
    .input(v.object({ appId: v.string(), developerId: v.string(), version: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPublish: t.procedure
    .input(
      v.object({
        appId: v.string(),
        developerId: v.string(),
        version: v.pipe(v.number(), v.integer()),
        autoApprove: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdVersionsVersion: t.procedure
    .input(
      v.object({
        appId: v.string(),
        version: v.pipe(v.number(), v.integer()),
        developerId: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdVersionsVersion: t.procedure
    .input(
      v.object({
        appId: v.string(),
        version: v.string(),
        developerId: v.string(),
        name: v.optional(v.string()),
        type: v.optional(v.string()),
        model: v.optional(v.string()),
        customData: v.optional(v.string()),
        attributes: v.optional(v.string()),
        restrict: v.optional(v.string()),
        allow: v.optional(v.string()),
        access: v.optional(v.string()),
        approvalRequired: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdVersionsVersion: t.procedure
    .input(v.object({ appId: v.string(), version: v.string(), developerId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppsAppIdVersionsVersion: t.procedure
    .input(
      v.object({
        appId: v.string(),
        version: v.string(),
        developerId: v.string(),
        name: v.optional(v.string()),
        type: v.optional(v.string()),
        model: v.optional(v.string()),
        customData: v.optional(v.string()),
        attributes: v.optional(v.string()),
        restrict: v.optional(v.string()),
        allow: v.optional(v.string()),
        access: v.optional(v.string()),
        approvalRequired: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdVersionsVersionStatus: t.procedure
    .input(
      v.object({
        appId: v.string(),
        version: v.pipe(v.number(), v.integer()),
        developerId: v.optional(v.string()),
        status: v.optional(v.picklist(['inReview', 'approved', 'suspended', 'rejected'])),
        modifiedBy: v.optional(v.picklist(['developer', 'administrator']), 'administrator'),
        reason: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
