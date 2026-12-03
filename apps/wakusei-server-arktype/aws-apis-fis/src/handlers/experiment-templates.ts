import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateExperimentTemplateActionInputSchema,
  CreateExperimentTemplateResponseSchema,
  CreateExperimentTemplateStopConditionInputSchema,
  CreateExperimentTemplateTargetInputSchema,
  DeleteExperimentTemplateResponseSchema,
  ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema,
  ExperimentTemplateS3LogConfigurationInputSchema,
  GetExperimentTemplateResponseSchema,
  ListExperimentTemplatesResponseSchema,
  LogSchemaVersionSchema,
  TagValueSchema,
  UpdateExperimentTemplateActionInputItemSchema,
  UpdateExperimentTemplateResponseSchema,
  UpdateExperimentTemplateStopConditionInputSchema,
  UpdateExperimentTemplateTargetInputSchema,
} from '../components'

export const getExperimentTemplates = os
  .route({
    method: 'GET',
    path: '/experimentTemplates',
    description: 'Lists your experiment templates.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
    }),
  )
  .output(ListExperimentTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExperimentTemplates = os
  .route({
    method: 'POST',
    path: '/experimentTemplates',
    description:
      '<p>Creates an experiment template. </p> <p>An experiment template includes the following components:</p> <ul> <li> <p> <b>Targets</b>: A target can be a specific resource in your Amazon Web Services environment, or one or more resources that match criteria that you specify, for example, resources that have specific tags.</p> </li> <li> <p> <b>Actions</b>: The actions to carry out on the target. You can specify multiple actions, the duration of each action, and when to start each action during an experiment.</p> </li> <li> <p> <b>Stop conditions</b>: If a stop condition is triggered while an experiment is running, the experiment is automatically stopped. You can define a stop condition as a CloudWatch alarm.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/fis/latest/userguide/experiment-templates.html">Experiment templates</a> in the <i>Fault Injection Simulator User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      clientToken: type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      description: type('string')
        .and(/[\s\S]+/)
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe('A description for the experiment template.'),
      stopConditions: type(CreateExperimentTemplateStopConditionInputSchema)
        .array()
        .describe('The stop conditions.'),
      'targets?': type({ '[string]': CreateExperimentTemplateTargetInputSchema }).describe(
        'The targets for the experiment.',
      ),
      actions: type({ '[string]': CreateExperimentTemplateActionInputSchema }).describe(
        'The actions for the experiment.',
      ),
      roleArn: type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
        ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'The tags to apply to the experiment template.',
      ),
      'logConfiguration?': type({
        'cloudWatchLogsConfiguration?': type(
          ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema,
        ).and(
          type('unknown').describe(
            'The configuration for experiment logging to Amazon CloudWatch Logs.',
          ),
        ),
        's3Configuration?': type(ExperimentTemplateS3LogConfigurationInputSchema).and(
          type('unknown').describe('The configuration for experiment logging to Amazon S3.'),
        ),
        'logSchemaVersion?': type(LogSchemaVersionSchema).and(
          type('unknown').describe('The schema version.'),
        ),
      }).describe('Specifies the configuration for experiment logging.'),
    }),
  )
  .output(CreateExperimentTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExperimentTemplatesId = os
  .route({
    method: 'GET',
    path: '/experimentTemplates/{id}',
    description: 'Gets information about the specified experiment template.',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    }),
  )
  .output(GetExperimentTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExperimentTemplatesId = os
  .route({
    method: 'DELETE',
    path: '/experimentTemplates/{id}',
    description: 'Deletes the specified experiment template.',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    }),
  )
  .output(DeleteExperimentTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExperimentTemplatesId = os
  .route({
    method: 'PATCH',
    path: '/experimentTemplates/{id}',
    description: 'Updates the specified experiment template.',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'description?': type('string')
        .and(/[\s\S]+/)
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe('A description for the template.'),
      'stopConditions?': type(UpdateExperimentTemplateStopConditionInputSchema)
        .array()
        .describe('The stop conditions for the experiment.'),
      'targets?': type({ '[string]': UpdateExperimentTemplateTargetInputSchema }).describe(
        'The targets for the experiment.',
      ),
      'actions?': type({ '[string]': UpdateExperimentTemplateActionInputItemSchema }).describe(
        'The actions for the experiment.',
      ),
      'roleArn?': type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
        ),
      'logConfiguration?': type({
        'cloudWatchLogsConfiguration?': type(
          ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema,
        ).and(
          type('unknown').describe(
            'The configuration for experiment logging to Amazon CloudWatch Logs.',
          ),
        ),
        's3Configuration?': type(ExperimentTemplateS3LogConfigurationInputSchema).and(
          type('unknown').describe('The configuration for experiment logging to Amazon S3.'),
        ),
        'logSchemaVersion?': type(LogSchemaVersionSchema).and(
          type('unknown').describe('The schema version.'),
        ),
      }).describe('Specifies the configuration for experiment logging.'),
    }),
  )
  .output(UpdateExperimentTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
