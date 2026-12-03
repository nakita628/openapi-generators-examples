import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateDeploymentJobResponseSchema,
  DeploymentApplicationConfigSchema,
  DeploymentTimeoutSchema,
  PercentageSchema,
  S3ObjectSchema,
  TagValueSchema,
} from '../components'

export const postCreateDeploymentJob = os
  .route({
    method: 'POST',
    path: '/createDeploymentJob',
    description:
      '<p>Deploys a specific version of a robot application to robots in a fleet.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important> <p>The robot application must have a numbered <code>applicationVersion</code> for consistency reasons. To create a new version, use <code>CreateRobotApplicationVersion</code> or see <a href="https://docs.aws.amazon.com/robomaker/latest/dg/create-robot-application-version.html">Creating a Robot Application Version</a>. </p> <note> <p>After 90 days, deployment jobs expire and will be deleted. They will no longer be accessible. </p> </note>',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    v.object({
      deploymentConfig: v.optional(
        v.pipe(
          v.partial(
            v.object({
              concurrentDeploymentPercentage: v.intersect([
                PercentageSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The percentage of robots receiving the deployment at the same time.',
                  ),
                ),
              ]),
              failureThresholdPercentage: v.intersect([
                PercentageSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The percentage of deployments that need to fail before stopping deployment.',
                  ),
                ),
              ]),
              robotDeploymentTimeoutInSeconds: v.intersect([
                DeploymentTimeoutSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The amount of time, in seconds, to wait for deployment to a single robot to complete. Choose a time between 1 minute and 7 days. The default is 5 hours.',
                  ),
                ),
              ]),
              downloadConditionFile: v.intersect([
                S3ObjectSchema,
                v.pipe(v.any(), v.description('The download condition file.')),
              ]),
            }),
          ),
          v.description('Information about a deployment configuration.'),
        ),
      ),
      clientRequestToken: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\-=]*/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
      fleet: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The Amazon Resource Name (ARN) of the fleet to deploy.'),
      ),
      deploymentApplicationConfigs: v.pipe(
        v.pipe(v.array(DeploymentApplicationConfigSchema), v.length(1)),
        v.description('The deployment application configuration.'),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'A map that contains tag keys and tag values that are attached to the deployment job.',
          ),
        ),
      ),
    }),
  )
  .output(CreateDeploymentJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
