import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AmazonCodeGuruProfilerIntegrationSchema,
  DescribeEventSourcesConfigResponseSchema,
  UpdateEventSourcesConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const eventSourcesRouter = t.router({
  putEventSources: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventSources: t.procedure.output(DescribeEventSourcesConfigResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
