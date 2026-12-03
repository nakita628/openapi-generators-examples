import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const appsRouter = t.router({
  getApps: t.procedure
    .input(
      z.object({
        query: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        pageNumber: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        userId: z.string().exactOptional(),
        isOwner: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApps: t.procedure
    .input(
      z.object({
        developerId: z.string(),
        name: z.string(),
        type: z.string().exactOptional(),
        model: z.string().exactOptional(),
        customData: z.string().exactOptional(),
        attributes: z.string().exactOptional(),
        restrict: z.string().exactOptional(),
        allow: z.string().exactOptional(),
        access: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsBySafeNameSafeName: t.procedure
    .input(
      z.object({
        safeName: z.string(),
        userId: z.string().exactOptional(),
        trackViews: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsTextSearch: t.procedure
    .input(
      z.object({
        query: z.string().exactOptional(),
        text: z.string(),
        fields: z.string(),
        pageNumber: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        userId: z.string().exactOptional(),
        isOwned: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsVersions: t.procedure
    .input(
      z.object({
        query: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        pageNumber: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        developerId: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppId: t.procedure
    .input(
      z.object({
        appId: z.string(),
        userId: z.string().exactOptional(),
        trackViews: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppId: t.procedure
    .input(z.object({ appId: z.string(), developerId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdLive: t.procedure
    .input(z.object({ appId: z.string(), developerId: z.string(), version: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPublish: t.procedure
    .input(
      z.object({
        appId: z.string(),
        developerId: z.string(),
        version: z.int(),
        autoApprove: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdVersionsVersion: t.procedure
    .input(
      z.object({ appId: z.string(), version: z.int(), developerId: z.string().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdVersionsVersion: t.procedure
    .input(
      z.object({
        appId: z.string(),
        version: z.string(),
        developerId: z.string(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        model: z.string().exactOptional(),
        customData: z.string().exactOptional(),
        attributes: z.string().exactOptional(),
        restrict: z.string().exactOptional(),
        allow: z.string().exactOptional(),
        access: z.string().exactOptional(),
        approvalRequired: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdVersionsVersion: t.procedure
    .input(z.object({ appId: z.string(), version: z.string(), developerId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppsAppIdVersionsVersion: t.procedure
    .input(
      z.object({
        appId: z.string(),
        version: z.string(),
        developerId: z.string(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        model: z.string().exactOptional(),
        customData: z.string().exactOptional(),
        attributes: z.string().exactOptional(),
        restrict: z.string().exactOptional(),
        allow: z.string().exactOptional(),
        access: z.string().exactOptional(),
        approvalRequired: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdVersionsVersionStatus: t.procedure
    .input(
      z.object({
        appId: z.string(),
        version: z.int(),
        developerId: z.string().exactOptional(),
        status: z.enum(['inReview', 'approved', 'suspended', 'rejected']).exactOptional(),
        modifiedBy: z.enum(['developer', 'administrator']).default('administrator').exactOptional(),
        reason: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
