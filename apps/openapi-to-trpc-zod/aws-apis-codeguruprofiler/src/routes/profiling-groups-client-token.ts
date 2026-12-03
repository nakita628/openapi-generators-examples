import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BooleanSchema, CreateProfilingGroupResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const profilingGroupsClientTokenRouter = t.router({
  postProfilingGroupsClientToken: t.procedure
    .input(
      z.object({
        clientToken: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(64),
        agentOrchestrationConfig: z
          .object({
            profilingEnabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' A <code>Boolean</code> that specifies whether the profiling agent collects profiling data or not. Set to <code>true</code> to enable profiling. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              ' Specifies whether profiling is enabled or disabled for a profiling group. It is used by <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a> to enable or disable profiling for a profiling group. ',
          })
          .exactOptional(),
        computePlatform: z
          .enum(['Default', 'AWSLambda'])
          .meta({
            description:
              ' The compute platform of the profiling group. Use <code>AWSLambda</code> if your application runs on AWS Lambda. Use <code>Default</code> if your application runs on a compute platform that is not AWS Lambda, such an Amazon EC2 instance, an on-premises server, or a different platform. If not specified, <code>Default</code> is used. ',
          })
          .exactOptional(),
        profilingGroupName: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the profiling group to create.' }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: ' A list of tags to add to the created profiling group. ' })
          .exactOptional(),
      }),
    )
    .output(CreateProfilingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
