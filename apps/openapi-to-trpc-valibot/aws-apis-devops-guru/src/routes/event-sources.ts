import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AmazonCodeGuruProfilerIntegrationSchema,
  DescribeEventSourcesConfigResponseSchema,
  UpdateEventSourcesConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const eventSourcesRouter = t.router({
  putEventSources: t.procedure
    .input(
      v.partial(
        v.object({
          EventSources: v.pipe(
            v.partial(
              v.object({
                AmazonCodeGuruProfiler: v.intersect([
                  AmazonCodeGuruProfilerIntegrationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Information about whether DevOps Guru is configured to consume recommendations which are generated from AWS CodeGuru Profiler.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Information about the integration of DevOps Guru as consumer with another AWS service, such as AWS CodeGuru Profiler via EventBridge.',
            ),
          ),
        }),
      ),
    )
    .output(UpdateEventSourcesConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventSources: t.procedure.output(DescribeEventSourcesConfigResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
