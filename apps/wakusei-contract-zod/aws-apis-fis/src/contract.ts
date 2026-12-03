import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().regex(/[\S]+/).min(1).max(1024).exactOptional(),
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
      z.object({
        clientToken: z
          .string()
          .regex(/[\S]+/)
          .min(1)
          .max(1024)
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          }),
        description: z
          .string()
          .regex(/[\s\S]+/)
          .max(512)
          .meta({ description: 'A description for the experiment template.' }),
        stopConditions: z
          .array(CreateExperimentTemplateStopConditionInputSchema)
          .meta({ description: 'The stop conditions.' }),
        targets: z
          .record(z.string(), CreateExperimentTemplateTargetInputSchema)
          .meta({ description: 'The targets for the experiment.' })
          .exactOptional(),
        actions: z
          .record(z.string(), CreateExperimentTemplateActionInputSchema)
          .meta({ description: 'The actions for the experiment.' }),
        roleArn: z
          .string()
          .regex(/[\S]+/)
          .min(20)
          .max(2048)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
          }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'The tags to apply to the experiment template.' })
          .exactOptional(),
        logConfiguration: z
          .object({
            cloudWatchLogsConfiguration: z
              .intersection(
                ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The configuration for experiment logging to Amazon CloudWatch Logs.',
                  }),
              )
              .exactOptional(),
            s3Configuration: z
              .intersection(
                ExperimentTemplateS3LogConfigurationInputSchema,
                z
                  .any()
                  .meta({ description: 'The configuration for experiment logging to Amazon S3.' }),
              )
              .exactOptional(),
            logSchemaVersion: z
              .intersection(
                LogSchemaVersionSchema,
                z.any().meta({ description: 'The schema version.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies the configuration for experiment logging.' })
          .exactOptional(),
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
    .input(z.object({ id: z.string().regex(/[\S]+/).max(64) }))
    .output(GetExperimentTemplateResponseSchema),
  deleteExperimentTemplatesId: oc
    .route({
      method: 'DELETE',
      path: '/experimentTemplates/{id}',
      description: 'Deletes the specified experiment template.',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string().regex(/[\S]+/).max(64) }))
    .output(DeleteExperimentTemplateResponseSchema),
  patchExperimentTemplatesId: oc
    .route({
      method: 'PATCH',
      path: '/experimentTemplates/{id}',
      description: 'Updates the specified experiment template.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string().regex(/[\S]+/).max(64),
        description: z
          .string()
          .regex(/[\s\S]+/)
          .max(512)
          .meta({ description: 'A description for the template.' })
          .exactOptional(),
        stopConditions: z
          .array(UpdateExperimentTemplateStopConditionInputSchema)
          .meta({ description: 'The stop conditions for the experiment.' })
          .exactOptional(),
        targets: z
          .record(z.string(), UpdateExperimentTemplateTargetInputSchema)
          .meta({ description: 'The targets for the experiment.' })
          .exactOptional(),
        actions: z
          .record(z.string(), UpdateExperimentTemplateActionInputItemSchema)
          .meta({ description: 'The actions for the experiment.' })
          .exactOptional(),
        roleArn: z
          .string()
          .regex(/[\S]+/)
          .min(20)
          .max(2048)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
          })
          .exactOptional(),
        logConfiguration: z
          .object({
            cloudWatchLogsConfiguration: z
              .intersection(
                ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The configuration for experiment logging to Amazon CloudWatch Logs.',
                  }),
              )
              .exactOptional(),
            s3Configuration: z
              .intersection(
                ExperimentTemplateS3LogConfigurationInputSchema,
                z
                  .any()
                  .meta({ description: 'The configuration for experiment logging to Amazon S3.' }),
              )
              .exactOptional(),
            logSchemaVersion: z
              .intersection(
                LogSchemaVersionSchema,
                z.any().meta({ description: 'The schema version.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies the configuration for experiment logging.' })
          .exactOptional(),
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
    .input(z.object({ id: z.string().regex(/[\S]+/).max(128) }))
    .output(GetActionResponseSchema),
  getExperimentsId: oc
    .route({
      method: 'GET',
      path: '/experiments/{id}',
      description: 'Gets information about the specified experiment.',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string().regex(/[\S]+/).max(64) }))
    .output(GetExperimentResponseSchema),
  deleteExperimentsId: oc
    .route({
      method: 'DELETE',
      path: '/experiments/{id}',
      description: 'Stops the specified experiment.',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string().regex(/[\S]+/).max(64) }))
    .output(StopExperimentResponseSchema),
  getTargetResourceTypesResourceType: oc
    .route({
      method: 'GET',
      path: '/targetResourceTypes/{resourceType}',
      description: 'Gets information about the specified resource type.',
      successDescription: 'Success',
    })
    .input(z.object({ resourceType: z.string().regex(/[\S]+/).max(128) }))
    .output(GetTargetResourceTypeResponseSchema),
  getActions: oc
    .route({
      method: 'GET',
      path: '/actions',
      description: 'Lists the available FIS actions.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().regex(/[\S]+/).min(1).max(1024).exactOptional(),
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
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().regex(/[\S]+/).min(1).max(1024).exactOptional(),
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
      z.object({
        clientToken: z
          .string()
          .regex(/[\S]+/)
          .min(1)
          .max(1024)
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          }),
        experimentTemplateId: z
          .string()
          .regex(/[\S]+/)
          .max(64)
          .meta({ description: 'The ID of the experiment template.' }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'The tags to apply to the experiment.' })
          .exactOptional(),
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
    .input(z.object({ resourceArn: z.string().regex(/[\S]+/).min(20).max(2048) }))
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description: 'Applies the specified tags to the specified resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z.string().regex(/[\S]+/).min(20).max(2048),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'The tags for the resource.' }),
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
      z.object({
        resourceArn: z.string().regex(/[\S]+/).min(20).max(2048),
        tagKeys: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TagKeySchema),
          )
          .exactOptional(),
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
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().regex(/[\S]+/).min(1).max(1024).exactOptional(),
      }),
    )
    .output(ListTargetResourceTypesResponseSchema),
}
