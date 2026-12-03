import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BatchPortalEntrySchema,
  FlagResponseSchema,
  FlagsForAppResponseSchema,
  PortalFlagStateBatchResponseSchema,
  PortalFlagStateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const featureFlagsRouter = t.router({
  getFeatureFlags202609AppIdFlagsAll: t.procedure
    .input(z.object({ appId: z.int32().meta({ examples: [null] }) }))
    .output(FlagsForAppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeatureFlags202609AppIdFlagsFlagName: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        flagName: z.string().meta({ examples: [null] }),
      }),
    )
    .output(FlagResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFeatureFlags202609AppIdFlagsFlagName: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        flagName: z.string().meta({ examples: [null] }),
        defaultState: z
          .enum(['ABSENT', 'OFF', 'ON'])
          .meta({
            description:
              'The state that the flag should have if there are no overrides for a particular portal',
            examples: [null],
          }),
        overrideState: z
          .enum(['ABSENT', 'OFF', 'ON'])
          .meta({
            description:
              'A flag value that supercedes all other overrides, including portal-level values. Mostly used for things like emergency overrides',
            examples: [null],
          })
          .exactOptional(),
      }),
    )
    .output(FlagResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFeatureFlags202609AppIdFlagsFlagName: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        flagName: z.string().meta({ examples: [null] }),
      }),
    )
    .output(FlagResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeatureFlags202609AppIdFlagsFlagNamePortals: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        flagName: z.string().meta({ examples: [null] }),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        startPortalId: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(PortalFlagStateBatchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeatureFlags202609AppIdFlagsFlagNamePortalsBatchDelete: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        flagName: z.string().meta({ examples: [null] }),
        portalIds: z
          .array(z.int32().meta({ examples: [null] }))
          .meta({
            description:
              'An array of integers representing the unique identifiers of the portals for which the feature flag states are to be deleted.',
            examples: [null],
          }),
      }),
    )
    .output(PortalFlagStateBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeatureFlags202609AppIdFlagsFlagNamePortalsBatchUpsert: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        flagName: z.string().meta({ examples: [null] }),
        portalStates: z
          .array(BatchPortalEntrySchema)
          .meta({
            description:
              'An array of portal flag state entries to be updated. Each entry contains details about the portal ID and the desired flag state.',
            examples: [null],
          }),
      }),
    )
    .output(PortalFlagStateBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeatureFlags202609AppIdFlagsFlagNamePortalsPortalId: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        flagName: z.string().meta({ examples: [null] }),
        portalId: z.int32().meta({ examples: [null] }),
      }),
    )
    .output(PortalFlagStateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFeatureFlags202609AppIdFlagsFlagNamePortalsPortalId: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        flagName: z.string().meta({ examples: [null] }),
        portalId: z.int32().meta({ examples: [null] }),
        flagState: z
          .enum(['ABSENT', 'OFF', 'ON'])
          .meta({
            description: 'The state that the given flag should be in for this portal',
            examples: [null],
          }),
      }),
    )
    .output(PortalFlagStateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFeatureFlags202609AppIdFlagsFlagNamePortalsPortalId: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        flagName: z.string().meta({ examples: [null] }),
        portalId: z.int32().meta({ examples: [null] }),
      }),
    )
    .output(PortalFlagStateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
