import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  CreateExperimentTemplateActionInputSchema,
  CreateExperimentTemplateResponseSchema,
  CreateExperimentTemplateStopConditionInputSchema,
  CreateExperimentTemplateTargetInputSchema,
  DeleteExperimentTemplateResponseSchema,
  ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema,
  ExperimentTemplateS3LogConfigurationInputSchema,
  GetActionResponseSchema,
  GetExperimentResponseSchema,
  GetExperimentTemplateResponseSchema,
  GetTargetResourceTypeResponseSchema,
  ListActionsResponseSchema,
  ListExperimentTemplatesResponseSchema,
  ListExperimentsResponseSchema,
  ListTagsForResourceResponseSchema,
  ListTargetResourceTypesResponseSchema,
  LogSchemaVersionSchema,
  StartExperimentResponseSchema,
  StopExperimentResponseSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UntagResourceResponseSchema,
  UpdateExperimentTemplateActionInputItemSchema,
  UpdateExperimentTemplateResponseSchema,
  UpdateExperimentTemplateStopConditionInputSchema,
  UpdateExperimentTemplateTargetInputSchema,
} from './components'

export const contract = {
  getExperimentTemplates: oc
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
    .output(ListExperimentTemplatesResponseSchema),
  postExperimentTemplates: oc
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
    .output(CreateExperimentTemplateResponseSchema),
  getExperimentTemplatesId: oc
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
    .output(GetExperimentTemplateResponseSchema),
  deleteExperimentTemplatesId: oc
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
    .output(DeleteExperimentTemplateResponseSchema),
  patchExperimentTemplatesId: oc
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
    .output(UpdateExperimentTemplateResponseSchema),
  getActionsId: oc
    .route({
      method: 'GET',
      path: '/actions/{id}',
      description: 'Gets information about the specified FIS action.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string')
          .and(/[\S]+/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(GetActionResponseSchema),
  getExperimentsId: oc
    .route({
      method: 'GET',
      path: '/experiments/{id}',
      description: 'Gets information about the specified experiment.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string')
          .and(/[\S]+/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(GetExperimentResponseSchema),
  deleteExperimentsId: oc
    .route({
      method: 'DELETE',
      path: '/experiments/{id}',
      description: 'Stops the specified experiment.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string')
          .and(/[\S]+/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(StopExperimentResponseSchema),
  getTargetResourceTypesResourceType: oc
    .route({
      method: 'GET',
      path: '/targetResourceTypes/{resourceType}',
      description: 'Gets information about the specified resource type.',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceType: type('string')
          .and(/[\S]+/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(GetTargetResourceTypeResponseSchema),
  getActions: oc
    .route({
      method: 'GET',
      path: '/actions',
      description: 'Lists the available FIS actions.',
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
    .output(ListActionsResponseSchema),
  getExperiments: oc
    .route({
      method: 'GET',
      path: '/experiments',
      description: 'Lists your experiments.',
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
    .output(ListExperimentsResponseSchema),
  postExperiments: oc
    .route({
      method: 'POST',
      path: '/experiments',
      description: 'Starts running an experiment from the specified experiment template.',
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
        experimentTemplateId: type('string')
          .and(/[\S]+/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The ID of the experiment template.'),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'The tags to apply to the experiment.',
        ),
      }),
    )
    .output(StartExperimentResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: 'Lists the tags for the specified resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .and(/[\S]+/)
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description: 'Applies the specified tags to the specified resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .and(/[\S]+/)
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        tags: type({ '[string]': TagValueSchema }).describe('The tags for the resource.'),
      }),
    )
    .output(TagResourceResponseSchema),
  deleteTagsResourceArn: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}',
      description: 'Removes the specified tags from the specified resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .and(/[\S]+/)
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'tagKeys?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TagKeySchema).array(),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
  getTargetResourceTypes: oc
    .route({
      method: 'GET',
      path: '/targetResourceTypes',
      description: 'Lists the target resource types.',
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
    .output(ListTargetResourceTypesResponseSchema),
}
