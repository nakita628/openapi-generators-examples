import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(FlagsForAppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeatureFlags202609AppIdFlagsFlagName: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        flagName: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(FlagResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFeatureFlags202609AppIdFlagsFlagName: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        flagName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        defaultState: v.pipe(
          v.picklist(['ABSENT', 'OFF', 'ON']),
          v.description(
            'The state that the flag should have if there are no overrides for a particular portal',
          ),
          v.metadata({ examples: [null] }),
        ),
        overrideState: v.optional(
          v.pipe(
            v.picklist(['ABSENT', 'OFF', 'ON']),
            v.description(
              'A flag value that supercedes all other overrides, including portal-level values. Mostly used for things like emergency overrides',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(FlagResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFeatureFlags202609AppIdFlagsFlagName: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        flagName: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(FlagResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeatureFlags202609AppIdFlagsFlagNamePortals: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        flagName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        ),
        startPortalId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(PortalFlagStateBatchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeatureFlags202609AppIdFlagsFlagNamePortalsBatchDelete: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        flagName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        portalIds: v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description(
            'An array of integers representing the unique identifiers of the portals for which the feature flag states are to be deleted.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PortalFlagStateBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeatureFlags202609AppIdFlagsFlagNamePortalsBatchUpsert: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        flagName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        portalStates: v.pipe(
          v.array(BatchPortalEntrySchema),
          v.description(
            'An array of portal flag state entries to be updated. Each entry contains details about the portal ID and the desired flag state.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PortalFlagStateBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeatureFlags202609AppIdFlagsFlagNamePortalsPortalId: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        flagName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        portalId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PortalFlagStateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFeatureFlags202609AppIdFlagsFlagNamePortalsPortalId: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        flagName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        portalId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        flagState: v.pipe(
          v.picklist(['ABSENT', 'OFF', 'ON']),
          v.description('The state that the given flag should be in for this portal'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PortalFlagStateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFeatureFlags202609AppIdFlagsFlagNamePortalsPortalId: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        flagName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        portalId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PortalFlagStateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
