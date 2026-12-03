import { os } from '@orpc/server'
import {
  CapabilitiesV1GetFeatureFlagsRequestSchema,
  CapabilitiesV1GetFeatureFlagsResponseSchema,
} from '../components'

export const postCapabilitiesV1FeatureFlagsServiceGetFeatureFlags = os
  .route({
    method: 'POST',
    path: '/capabilities.v1.FeatureFlagsService/GetFeatureFlags',
    tags: ['capabilities.v1.FeatureFlagsService'],
    summary: 'Retrieve feature flags that are enabled for a particular tenant',
    description: 'Retrieve feature flags that are enabled for a particular tenant',
    successDescription: 'Success',
  })
  .input(CapabilitiesV1GetFeatureFlagsRequestSchema)
  .output(CapabilitiesV1GetFeatureFlagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
