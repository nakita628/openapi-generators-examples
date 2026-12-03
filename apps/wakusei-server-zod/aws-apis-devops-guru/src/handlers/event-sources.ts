import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      EventSources: z
        .object({
          AmazonCodeGuruProfiler: z
            .intersection(
              AmazonCodeGuruProfilerIntegrationSchema,
              z
                .any()
                .meta({
                  description:
                    'Information about whether DevOps Guru is configured to consume recommendations which are generated from AWS CodeGuru Profiler.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Information about the integration of DevOps Guru as consumer with another AWS service, such as AWS CodeGuru Profiler via EventBridge.',
        })
        .exactOptional(),
    }),
  )
  .output(UpdateEventSourcesConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
