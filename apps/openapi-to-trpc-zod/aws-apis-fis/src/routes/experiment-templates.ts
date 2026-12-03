import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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

const t = initTRPC.create()

export const experimentTemplatesRouter = t.router({
  getExperimentTemplates: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().regex(/[\S]+/).min(1).max(1024).exactOptional(),
      }),
    )
    .output(ListExperimentTemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExperimentTemplates: t.procedure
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
    .output(CreateExperimentTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExperimentTemplatesId: t.procedure
    .input(z.object({ id: z.string().regex(/[\S]+/).max(64) }))
    .output(GetExperimentTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExperimentTemplatesId: t.procedure
    .input(z.object({ id: z.string().regex(/[\S]+/).max(64) }))
    .output(DeleteExperimentTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExperimentTemplatesId: t.procedure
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
    .output(UpdateExperimentTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
