import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BooleanSchema, CreateProfilingGroupResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const profilingGroupsClientTokenRouter = t.router({
  postProfilingGroupsClientToken: t.procedure
    .input(
      v.object({
        clientToken: v.pipe(
          v.string(),
          v.regex(/^[\w-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        agentOrchestrationConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                profilingEnabled: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      ' A <code>Boolean</code> that specifies whether the profiling agent collects profiling data or not. Set to <code>true</code> to enable profiling. ',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              ' Specifies whether profiling is enabled or disabled for a profiling group. It is used by <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a> to enable or disable profiling for a profiling group. ',
            ),
          ),
        ),
        computePlatform: v.optional(
          v.pipe(
            v.picklist(['Default', 'AWSLambda']),
            v.description(
              ' The compute platform of the profiling group. Use <code>AWSLambda</code> if your application runs on AWS Lambda. Use <code>Default</code> if your application runs on a compute platform that is not AWS Lambda, such an Amazon EC2 instance, an on-premises server, or a different platform. If not specified, <code>Default</code> is used. ',
            ),
          ),
        ),
        profilingGroupName: v.pipe(
          v.pipe(v.string(), v.regex(/^[\w-]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The name of the profiling group to create.'),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(' A list of tags to add to the created profiling group. '),
          ),
        ),
      }),
    )
    .output(CreateProfilingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
