import { os } from '@orpc/server'
import {
  CreateObservabilityConfigurationRequestSchema,
  CreateObservabilityConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAppRunnerCreateObservabilityConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.CreateObservabilityConfiguration',
    description:
      "<p>Create an App Runner observability configuration resource. App Runner requires this resource when you create or update App Runner services and you want to enable non-default observability features. You can share an observability configuration across multiple services.</p> <p>Create multiple revisions of a configuration by calling this action multiple times using the same <code>ObservabilityConfigurationName</code>. The call returns incremental <code>ObservabilityConfigurationRevision</code> values. When you create a service and configure an observability configuration resource, the service uses the latest active revision of the observability configuration by default. You can optionally configure the service to use a specific revision.</p> <p>The observability configuration resource is designed to configure multiple features (currently one feature, tracing). This action takes optional parameters that describe the configuration of these features (currently one parameter, <code>TraceConfiguration</code>). If you don't specify a feature parameter, App Runner doesn't enable the feature.</p>",
    successDescription: 'Success',
  })
  .input(CreateObservabilityConfigurationRequestSchema)
  .output(CreateObservabilityConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
