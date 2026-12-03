import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(CreateExperimentTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExperimentTemplatesId = os
  .route({
    method: 'GET',
    path: '/experimentTemplates/{id}',
    description: 'Gets information about the specified experiment template.',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)) }))
  .output(GetExperimentTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExperimentTemplatesId = os
  .route({
    method: 'DELETE',
    path: '/experimentTemplates/{id}',
    description: 'Deletes the specified experiment template.',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)) }))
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
  .output(UpdateExperimentTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
