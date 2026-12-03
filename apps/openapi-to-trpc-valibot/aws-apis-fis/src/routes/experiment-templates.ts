import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const experimentTemplatesRouter = t.router({
  getExperimentTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          nextToken: v.pipe(
            v.string(),
            v.regex(/[\S]+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
        }),
      ),
    )
    .output(ListExperimentTemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExperimentTemplates: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExperimentTemplatesId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)) }))
    .output(GetExperimentTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExperimentTemplatesId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)) }))
    .output(DeleteExperimentTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExperimentTemplatesId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
