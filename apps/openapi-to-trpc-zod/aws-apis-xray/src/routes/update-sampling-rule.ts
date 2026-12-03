import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AttributeMapSchema,
  HTTPMethodSchema,
  HostSchema,
  NullableDoubleSchema,
  NullableIntegerSchema,
  ResourceARNSchema,
  RuleNameSchema,
  ServiceNameSchema,
  ServiceTypeSchema,
  StringSchema,
  URLPathSchema,
  UpdateSamplingRuleResultSchema,
} from '../components'

const t = initTRPC.create()

export const UpdateSamplingRuleRouter = t.router({
  postUpdateSamplingRule: t.procedure
    .input(
      z.object({
        SamplingRuleUpdate: z
          .object({
            RuleName: z
              .intersection(
                RuleNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
                  }),
              )
              .exactOptional(),
            RuleARN: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
                  }),
              )
              .exactOptional(),
            ResourceARN: z
              .intersection(
                ResourceARNSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Matches the ARN of the Amazon Web Services resource on which the service runs.',
                  }),
              )
              .exactOptional(),
            Priority: z
              .intersection(
                NullableIntegerSchema,
                z.any().meta({ description: 'The priority of the sampling rule.' }),
              )
              .exactOptional(),
            FixedRate: z
              .intersection(
                NullableDoubleSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The percentage of matching requests to instrument, after the reservoir is exhausted.',
                  }),
              )
              .exactOptional(),
            ReservoirSize: z
              .intersection(
                NullableIntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A fixed number of matching requests to instrument per second, prior to applying the fixed rate. The reservoir is not used directly by services, but applies to all services using the rule collectively.',
                  }),
              )
              .exactOptional(),
            Host: z
              .intersection(
                HostSchema,
                z.any().meta({ description: 'Matches the hostname from a request URL.' }),
              )
              .exactOptional(),
            ServiceName: z
              .intersection(
                ServiceNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Matches the <code>name</code> that the service uses to identify itself in segments.',
                  }),
              )
              .exactOptional(),
            ServiceType: z
              .intersection(
                ServiceTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Matches the <code>origin</code> that the service uses to identify its type in segments.',
                  }),
              )
              .exactOptional(),
            HTTPMethod: z
              .intersection(
                HTTPMethodSchema,
                z.any().meta({ description: 'Matches the HTTP method of a request.' }),
              )
              .exactOptional(),
            URLPath: z
              .intersection(
                URLPathSchema,
                z.any().meta({ description: 'Matches the path from a request URL.' }),
              )
              .exactOptional(),
            Attributes: z
              .intersection(
                AttributeMapSchema,
                z.any().meta({ description: 'Matches attributes derived from the request.' }),
              )
              .exactOptional(),
          })
          .meta({
            description: "A document specifying changes to a sampling rule's configuration.",
          }),
      }),
    )
    .output(UpdateSamplingRuleResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
