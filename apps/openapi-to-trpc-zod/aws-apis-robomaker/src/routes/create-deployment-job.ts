import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateDeploymentJobResponseSchema,
  DeploymentApplicationConfigSchema,
  DeploymentTimeoutSchema,
  PercentageSchema,
  S3ObjectSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const createDeploymentJobRouter = t.router({
  postCreateDeploymentJob: t.procedure
    .input(
      z.object({
        deploymentConfig: z
          .object({
            concurrentDeploymentPercentage: z
              .intersection(
                PercentageSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The percentage of robots receiving the deployment at the same time.',
                  }),
              )
              .exactOptional(),
            failureThresholdPercentage: z
              .intersection(
                PercentageSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The percentage of deployments that need to fail before stopping deployment.',
                  }),
              )
              .exactOptional(),
            robotDeploymentTimeoutInSeconds: z
              .intersection(
                DeploymentTimeoutSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The amount of time, in seconds, to wait for deployment to a single robot to complete. Choose a time between 1 minute and 7 days. The default is 5 hours.',
                  }),
              )
              .exactOptional(),
            downloadConditionFile: z
              .intersection(
                S3ObjectSchema,
                z.any().meta({ description: 'The download condition file.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about a deployment configuration.' })
          .exactOptional(),
        clientRequestToken: z
          .string()
          .regex(/[a-zA-Z0-9_\-=]*/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          }),
        fleet: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The Amazon Resource Name (ARN) of the fleet to deploy.' }),
        deploymentApplicationConfigs: z
          .array(DeploymentApplicationConfigSchema)
          .length(1)
          .meta({ description: 'The deployment application configuration.' }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A map that contains tag keys and tag values that are attached to the deployment job.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateDeploymentJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
