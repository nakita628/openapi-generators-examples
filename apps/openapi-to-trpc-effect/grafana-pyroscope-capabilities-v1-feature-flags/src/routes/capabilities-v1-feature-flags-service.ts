import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CapabilitiesV1GetFeatureFlagsRequestSchema,
  CapabilitiesV1GetFeatureFlagsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const capabilitiesV1FeatureFlagsServiceRouter = t.router({
  postCapabilitiesV1FeatureFlagsServiceGetFeatureFlags: t.procedure
    .input(Schema.toStandardSchemaV1(CapabilitiesV1GetFeatureFlagsRequestSchema))
    .output(Schema.toStandardSchemaV1(CapabilitiesV1GetFeatureFlagsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
