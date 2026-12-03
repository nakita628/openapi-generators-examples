import { os } from '@orpc/server'
import {
  GetTelemetryMetadataRequestSchema,
  GetTelemetryMetadataResponseSchema,
} from '../components'

export const postXAmzTargetInspectorServiceGetTelemetryMetadata = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.GetTelemetryMetadata',
    description: 'Information about the data that is collected for the specified assessment run.',
    successDescription: 'Success',
  })
  .input(GetTelemetryMetadataRequestSchema)
  .output(GetTelemetryMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
