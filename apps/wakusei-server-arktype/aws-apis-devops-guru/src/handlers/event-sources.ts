import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AmazonCodeGuruProfilerIntegrationSchema,
  DescribeEventSourcesConfigResponseSchema,
  UpdateEventSourcesConfigResponseSchema,
} from '../components'

export const postEventSources = os
  .route({
    method: 'POST',
    path: '/event-sources',
    description:
      'Returns the integration status of services that are integrated with DevOps Guru as Consumer via EventBridge. The one service that can be integrated with DevOps Guru is Amazon CodeGuru Profiler, which can produce proactive recommendations which can be stored and viewed in DevOps Guru.',
    successDescription: 'Success',
  })
  .output(DescribeEventSourcesConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEventSources = os
  .route({
    method: 'PUT',
    path: '/event-sources',
    description:
      'Enables or disables integration with a service that can be integrated with DevOps Guru. The one service that can be integrated with DevOps Guru is Amazon CodeGuru Profiler, which can produce proactive recommendations which can be stored and viewed in DevOps Guru.',
    successDescription: 'Success',
  })
  .input(
    type({
      'EventSources?': type({
        'AmazonCodeGuruProfiler?': type(AmazonCodeGuruProfilerIntegrationSchema).and(
          type('unknown').describe(
            'Information about whether DevOps Guru is configured to consume recommendations which are generated from AWS CodeGuru Profiler.',
          ),
        ),
      }).describe(
        'Information about the integration of DevOps Guru as consumer with another AWS service, such as AWS CodeGuru Profiler via EventBridge.',
      ),
    }),
  )
  .output(UpdateEventSourcesConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
