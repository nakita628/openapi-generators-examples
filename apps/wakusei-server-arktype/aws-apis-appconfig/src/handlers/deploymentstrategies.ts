import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeploymentStrategiesSchema, DeploymentStrategySchema, TagValueSchema } from '../components'

export const getDeploymentstrategies = os
  .route({
    method: 'GET',
    path: '/deploymentstrategies',
    description: 'Lists deployment strategies.',
    successDescription: 'Success',
  })
  .input(
    type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'next_token?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(DeploymentStrategiesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeploymentstrategies = os
  .route({
    method: 'POST',
    path: '/deploymentstrategies',
    description:
      'Creates a deployment strategy that defines important criteria for rolling out your configuration to the designated targets. A deployment strategy includes the overall duration required, a percentage of targets to receive the deployment during each interval, an algorithm that defines how percentage grows, and bake time.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      Name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('A name for the deployment strategy.'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('A description of the deployment strategy.'),
      DeploymentDurationInMinutes: type('number.integer >= 0 & number.integer <= 1440').describe(
        'Total amount of time for a deployment to last.',
      ),
      'FinalBakeTimeInMinutes?': type('number.integer >= 0 & number.integer <= 1440').describe(
        'Specifies the amount of time AppConfig monitors for Amazon CloudWatch alarms after the configuration has been deployed to 100% of its targets, before considering the deployment to be complete. If an alarm is triggered during this time, AppConfig rolls back the deployment. You must configure permissions for AppConfig to roll back based on CloudWatch alarms. For more information, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/getting-started-with-appconfig-cloudwatch-alarms-permissions.html">Configuring permissions for rollback based on Amazon CloudWatch alarms</a> in the <i>AppConfig User Guide</i>.',
      ),
      GrowthFactor: type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .atLeast(1)
        .atMost(100)
        .describe(
          'The percentage of targets to receive a deployed configuration during each interval.',
        ),
      'GrowthType?': type("'LINEAR' | 'EXPONENTIAL'").describe(
        '<p>The algorithm used to define how percentage grows over time. AppConfig supports the following growth types:</p> <p> <b>Linear</b>: For this type, AppConfig processes the deployment by dividing the total number of targets by the value specified for <code>Step percentage</code>. For example, a linear deployment that uses a <code>Step percentage</code> of 10 deploys the configuration to 10 percent of the hosts. After those deployments are complete, the system deploys the configuration to the next 10 percent. This continues until 100% of the targets have successfully received the configuration.</p> <p> <b>Exponential</b>: For this type, AppConfig processes the deployment exponentially using the following formula: <code>G*(2^N)</code>. In this formula, <code>G</code> is the growth factor specified by the user and <code>N</code> is the number of steps until the configuration is deployed to all targets. For example, if you specify a growth factor of 2, then the system rolls out the configuration as follows:</p> <p> <code>2*(2^0)</code> </p> <p> <code>2*(2^1)</code> </p> <p> <code>2*(2^2)</code> </p> <p>Expressed numerically, the deployment rolls out as follows: 2% of the targets, 4% of the targets, 8% of the targets, and continues until the configuration has been deployed to all targets.</p>',
      ),
      'ReplicateTo?': type("'NONE' | 'SSM_DOCUMENT'").describe(
        'Save the deployment strategy to a Systems Manager (SSM) document.',
      ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'Metadata to assign to the deployment strategy. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
      ),
    }),
  )
  .output(DeploymentStrategySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeploymentstrategiesDeploymentStrategyId = os
  .route({
    method: 'GET',
    path: '/deploymentstrategies/{DeploymentStrategyId}',
    description:
      'Retrieves information about a deployment strategy. A deployment strategy defines important criteria for rolling out your configuration to the designated targets. A deployment strategy includes the overall duration required, a percentage of targets to receive the deployment during each interval, an algorithm that defines how percentage grows, and bake time.',
    successDescription: 'Success',
  })
  .input(
    type({
      DeploymentStrategyId: type('string').and(/(^[a-z0-9]{4,7}$|^AppConfig\.[A-Za-z0-9]{9,40}$)/),
    }),
  )
  .output(DeploymentStrategySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeploymentstrategiesDeploymentStrategyId = os
  .route({
    method: 'PATCH',
    path: '/deploymentstrategies/{DeploymentStrategyId}',
    description: 'Updates a deployment strategy.',
    successDescription: 'Success',
  })
  .input(
    type({
      DeploymentStrategyId: type('string').and(/(^[a-z0-9]{4,7}$|^AppConfig\.[A-Za-z0-9]{9,40}$)/),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('A description of the deployment strategy.'),
      'DeploymentDurationInMinutes?': type('number.integer >= 0 & number.integer <= 1440').describe(
        'Total amount of time for a deployment to last.',
      ),
      'FinalBakeTimeInMinutes?': type('number.integer >= 0 & number.integer <= 1440').describe(
        'The amount of time that AppConfig monitors for alarms before considering the deployment to be complete and no longer eligible for automatic rollback.',
      ),
      'GrowthFactor?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .atLeast(1)
        .atMost(100)
        .describe(
          'The percentage of targets to receive a deployed configuration during each interval.',
        ),
      'GrowthType?': type("'LINEAR' | 'EXPONENTIAL'").describe(
        '<p>The algorithm used to define how percentage grows over time. AppConfig supports the following growth types:</p> <p> <b>Linear</b>: For this type, AppConfig processes the deployment by increments of the growth factor evenly distributed over the deployment time. For example, a linear deployment that uses a growth factor of 20 initially makes the configuration available to 20 percent of the targets. After 1/5th of the deployment time has passed, the system updates the percentage to 40 percent. This continues until 100% of the targets are set to receive the deployed configuration.</p> <p> <b>Exponential</b>: For this type, AppConfig processes the deployment exponentially using the following formula: <code>G*(2^N)</code>. In this formula, <code>G</code> is the growth factor specified by the user and <code>N</code> is the number of steps until the configuration is deployed to all targets. For example, if you specify a growth factor of 2, then the system rolls out the configuration as follows:</p> <p> <code>2*(2^0)</code> </p> <p> <code>2*(2^1)</code> </p> <p> <code>2*(2^2)</code> </p> <p>Expressed numerically, the deployment rolls out as follows: 2% of the targets, 4% of the targets, 8% of the targets, and continues until the configuration has been deployed to all targets.</p>',
      ),
    }),
  )
  .output(DeploymentStrategySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
