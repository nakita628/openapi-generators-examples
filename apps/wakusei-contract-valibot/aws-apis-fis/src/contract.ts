import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        nextToken: v.optional(
          v.pipe(v.string(), v.regex(/[\S]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
        ),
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
      v.object({
        clientToken: v.pipe(
          v.pipe(v.string(), v.regex(/[\S]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description(
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          ),
        ),
        description: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]+/), v.maxCodePoints(512)),
          v.description('A description for the experiment template.'),
        ),
        stopConditions: v.pipe(
          v.array(CreateExperimentTemplateStopConditionInputSchema),
          v.description('The stop conditions.'),
        ),
        targets: v.optional(
          v.pipe(
            v.record(v.string(), CreateExperimentTemplateTargetInputSchema),
            v.description('The targets for the experiment.'),
          ),
        ),
        actions: v.pipe(
          v.record(v.string(), CreateExperimentTemplateActionInputSchema),
          v.description('The actions for the experiment.'),
        ),
        roleArn: v.pipe(
          v.pipe(v.string(), v.regex(/[\S]+/), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description(
            'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags to apply to the experiment template.'),
          ),
        ),
        logConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                cloudWatchLogsConfiguration: v.intersect([
                  ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The configuration for experiment logging to Amazon CloudWatch Logs.',
                    ),
                  ),
                ]),
                s3Configuration: v.intersect([
                  ExperimentTemplateS3LogConfigurationInputSchema,
                  v.pipe(
                    v.any(),
                    v.description('The configuration for experiment logging to Amazon S3.'),
                  ),
                ]),
                logSchemaVersion: v.intersect([
                  LogSchemaVersionSchema,
                  v.pipe(v.any(), v.description('The schema version.')),
                ]),
              }),
            ),
            v.description('Specifies the configuration for experiment logging.'),
          ),
        ),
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
    .input(v.object({ id: v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)) }))
    .output(GetExperimentTemplateResponseSchema),
  deleteExperimentTemplatesId: oc
    .route({
      method: 'DELETE',
      path: '/experimentTemplates/{id}',
      description: 'Deletes the specified experiment template.',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)) }))
    .output(DeleteExperimentTemplateResponseSchema),
  patchExperimentTemplatesId: oc
    .route({
      method: 'PATCH',
      path: '/experimentTemplates/{id}',
      description: 'Updates the specified experiment template.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]+/), v.maxCodePoints(512)),
            v.description('A description for the template.'),
          ),
        ),
        stopConditions: v.optional(
          v.pipe(
            v.array(UpdateExperimentTemplateStopConditionInputSchema),
            v.description('The stop conditions for the experiment.'),
          ),
        ),
        targets: v.optional(
          v.pipe(
            v.record(v.string(), UpdateExperimentTemplateTargetInputSchema),
            v.description('The targets for the experiment.'),
          ),
        ),
        actions: v.optional(
          v.pipe(
            v.record(v.string(), UpdateExperimentTemplateActionInputItemSchema),
            v.description('The actions for the experiment.'),
          ),
        ),
        roleArn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\S]+/), v.minCodePoints(20), v.maxCodePoints(2048)),
            v.description(
              'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
            ),
          ),
        ),
        logConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                cloudWatchLogsConfiguration: v.intersect([
                  ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The configuration for experiment logging to Amazon CloudWatch Logs.',
                    ),
                  ),
                ]),
                s3Configuration: v.intersect([
                  ExperimentTemplateS3LogConfigurationInputSchema,
                  v.pipe(
                    v.any(),
                    v.description('The configuration for experiment logging to Amazon S3.'),
                  ),
                ]),
                logSchemaVersion: v.intersect([
                  LogSchemaVersionSchema,
                  v.pipe(v.any(), v.description('The schema version.')),
                ]),
              }),
            ),
            v.description('Specifies the configuration for experiment logging.'),
          ),
        ),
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
    .input(v.object({ id: v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(128)) }))
    .output(GetActionResponseSchema),
  getExperimentsId: oc
    .route({
      method: 'GET',
      path: '/experiments/{id}',
      description: 'Gets information about the specified experiment.',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)) }))
    .output(GetExperimentResponseSchema),
  deleteExperimentsId: oc
    .route({
      method: 'DELETE',
      path: '/experiments/{id}',
      description: 'Stops the specified experiment.',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)) }))
    .output(StopExperimentResponseSchema),
  getTargetResourceTypesResourceType: oc
    .route({
      method: 'GET',
      path: '/targetResourceTypes/{resourceType}',
      description: 'Gets information about the specified resource type.',
      successDescription: 'Success',
    })
    .input(v.object({ resourceType: v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(128)) }))
    .output(GetTargetResourceTypeResponseSchema),
  getActions: oc
    .route({
      method: 'GET',
      path: '/actions',
      description: 'Lists the available FIS actions.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        nextToken: v.optional(
          v.pipe(v.string(), v.regex(/[\S]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
        ),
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
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        nextToken: v.optional(
          v.pipe(v.string(), v.regex(/[\S]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
        ),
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
      v.object({
        clientToken: v.pipe(
          v.pipe(v.string(), v.regex(/[\S]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description(
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          ),
        ),
        experimentTemplateId: v.pipe(
          v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)),
          v.description('The ID of the experiment template.'),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags to apply to the experiment.'),
          ),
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
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/[\S]+/),
          v.minCodePoints(20),
          v.maxCodePoints(2048),
        ),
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
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/[\S]+/),
          v.minCodePoints(20),
          v.maxCodePoints(2048),
        ),
        tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('The tags for the resource.'),
        ),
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
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/[\S]+/),
          v.minCodePoints(20),
          v.maxCodePoints(2048),
        ),
        tagKeys: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagKeySchema),
          ),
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
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        nextToken: v.optional(
          v.pipe(v.string(), v.regex(/[\S]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
        ),
      }),
    )
    .output(ListTargetResourceTypesResponseSchema),
}
