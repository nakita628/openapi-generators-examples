import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateDatasetResponseSchema,
  CreateModelResponseSchema,
  CreateProjectResponseSchema,
  DatasetGroundTruthManifestSchema,
  DeleteDatasetResponseSchema,
  DeleteModelResponseSchema,
  DeleteProjectResponseSchema,
  DescribeDatasetResponseSchema,
  DescribeModelPackagingJobResponseSchema,
  DescribeModelResponseSchema,
  DescribeProjectResponseSchema,
  DetectAnomaliesResponseSchema,
  GreengrassConfigurationSchema,
  ListDatasetEntriesResponseSchema,
  ListModelPackagingJobsResponseSchema,
  ListModelsResponseSchema,
  ListProjectsResponseSchema,
  ListTagsForResourceResponseSchema,
  S3LocationSchema,
  StartModelPackagingJobResponseSchema,
  StartModelResponseSchema,
  StopModelResponseSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagSchema,
  UntagResourceResponseSchema,
  UpdateDatasetEntriesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const _20201120Router = t.router({
  post20201120ProjectsProjectNameDatasets: t.procedure
    .input(
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
        DatasetType: z
          .string()
          .regex(/train|test/)
          .min(1)
          .max(10)
          .meta({
            description:
              'The type of the dataset. Specify <code>train</code> for a training dataset. Specify <code>test</code> for a test dataset.',
          }),
        DatasetSource: z
          .object({
            GroundTruthManifest: z
              .intersection(
                DatasetGroundTruthManifestSchema,
                z.any().meta({ description: 'Location information for the manifest file.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Information about the location of a manifest file that Amazon Lookout for Vision uses to to create a dataset.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateDatasetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120ProjectsProjectNameModels: t.procedure
    .input(
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
        nextToken: z
          .string()
          .regex(/^[a-zA-Z0-9\/\+\=]{0,2048}$/)
          .max(2048)
          .exactOptional(),
        maxResults: z.int().min(1).max(100).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20201120ProjectsProjectNameModels: t.procedure
    .input(
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
        Description: z
          .string()
          .regex(/[0-9A-Za-z\.\-_]*/)
          .min(1)
          .max(500)
          .meta({ description: 'A description for the version of the model.' })
          .exactOptional(),
        OutputConfig: z
          .object({
            S3Location: z
              .intersection(
                S3LocationSchema,
                z.any().meta({ description: 'The S3 location for the output.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The S3 location where Amazon Lookout for Vision saves model training files.',
          }),
        KmsKeyId: z
          .string()
          .regex(/^[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,2048}$/)
          .min(1)
          .max(2048)
          .meta({
            description:
              'The identifier for your AWS KMS key. The key is used to encrypt training and test images copied into the service for model training. Your source images are unaffected. If this parameter is not specified, the copied images are encrypted by a key that AWS owns and manages.',
          })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({
            description: 'A set of tags (key-value pairs) that you want to attach to the model.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120Projects: t.procedure
    .input(
      z.object({
        nextToken: z
          .string()
          .regex(/^[a-zA-Z0-9\/\+\=]{0,2048}$/)
          .max(2048)
          .exactOptional(),
        maxResults: z.int().min(1).max(100).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListProjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20201120Projects: t.procedure
    .input(
      z.object({
        ProjectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255)
          .meta({ description: 'The name for the project.' }),
      }),
    )
    .output(CreateProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120ProjectsProjectNameDatasetsDatasetType: t.procedure
    .input(
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
        datasetType: z
          .string()
          .regex(/train|test/)
          .min(1)
          .max(10),
      }),
    )
    .output(DescribeDatasetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20201120ProjectsProjectNameDatasetsDatasetType: t.procedure
    .input(
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
        datasetType: z
          .string()
          .regex(/train|test/)
          .min(1)
          .max(10),
      }),
    )
    .output(DeleteDatasetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120ProjectsProjectNameModelsModelVersion: t.procedure
    .input(
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
        modelVersion: z
          .string()
          .regex(/([1-9][0-9]*|latest)/)
          .min(1)
          .max(10),
      }),
    )
    .output(DescribeModelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20201120ProjectsProjectNameModelsModelVersion: t.procedure
    .input(
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
        modelVersion: z
          .string()
          .regex(/([1-9][0-9]*)/)
          .min(1)
          .max(10),
      }),
    )
    .output(DeleteModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120ProjectsProjectName: t.procedure
    .input(
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
      }),
    )
    .output(DescribeProjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20201120ProjectsProjectName: t.procedure
    .input(
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
      }),
    )
    .output(DeleteProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120ProjectsProjectNameModelpackagingjobsJobName: t.procedure
    .input(
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
        jobName: z
          .string()
          .regex(/[a-zA-Z0-9-]+/)
          .min(1)
          .max(64),
      }),
    )
    .output(DescribeModelPackagingJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20201120ProjectsProjectNameModelsModelVersionDetectContentType: t.procedure
    .input(
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
        modelVersion: z
          .string()
          .regex(/([1-9][0-9]*|latest)/)
          .min(1)
          .max(10),
        Body: z
          .string()
          .meta({ description: 'The unencrypted image bytes that you want to analyze. ' }),
      }),
    )
    .output(DetectAnomaliesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120ProjectsProjectNameDatasetsDatasetTypeEntries: t.procedure
    .input(
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
        datasetType: z
          .string()
          .regex(/train|test/)
          .min(1)
          .max(10),
        labeled: z.boolean().exactOptional(),
        anomalyClass: z
          .string()
          .regex(/(normal|anomaly)/)
          .min(1)
          .max(10)
          .exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        nextToken: z
          .string()
          .regex(/^[a-zA-Z0-9\/\+\=]{0,2048}$/)
          .max(2048)
          .exactOptional(),
        maxResults: z.int().min(1).max(100).exactOptional(),
        sourceRefContains: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListDatasetEntriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patch20201120ProjectsProjectNameDatasetsDatasetTypeEntries: t.procedure
    .input(
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
        datasetType: z
          .string()
          .regex(/train|test/)
          .min(1)
          .max(10),
        Changes: z
          .string()
          .min(1)
          .max(10485760)
          .meta({ description: 'The entries to add to the dataset.' }),
      }),
    )
    .output(UpdateDatasetEntriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120ProjectsProjectNameModelpackagingjobs: t.procedure
    .input(
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
        nextToken: z
          .string()
          .regex(/^[a-zA-Z0-9\/\+\=]{0,2048}$/)
          .max(2048)
          .exactOptional(),
        maxResults: z.int().min(1).max(100).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListModelPackagingJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20201120ProjectsProjectNameModelpackagingjobs: t.procedure
    .input(
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
        ModelVersion: z
          .string()
          .regex(/([1-9][0-9]*|latest)/)
          .min(1)
          .max(10)
          .meta({
            description: ' The version of the model within the project that you want to package. ',
          }),
        JobName: z
          .string()
          .regex(/[a-zA-Z0-9-]+/)
          .min(1)
          .max(64)
          .meta({
            description:
              "A name for the model packaging job. If you don't supply a value, the service creates a job name for you. ",
          })
          .exactOptional(),
        Configuration: z
          .object({
            Greengrass: z
              .intersection(
                GreengrassConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' Configuration information for the AWS IoT Greengrass component in a model packaging job. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              ' Configuration information for a Amazon Lookout for Vision model packaging job. For more information, see <a>StartModelPackagingJob</a>. ',
          }),
        Description: z
          .string()
          .regex(/[a-zA-Z0-9-_. ()':,;?]+/)
          .min(1)
          .max(256)
          .meta({ description: 'A description for the model packaging job. ' })
          .exactOptional(),
      }),
    )
    .output(StartModelPackagingJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120TagsResourceArn: t.procedure
    .input(z.object({ resourceArn: z.string().min(1).max(1011) }))
    .output(ListTagsForResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20201120TagsResourceArn: t.procedure
    .input(
      z.object({
        resourceArn: z.string().min(1).max(1011),
        Tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({ description: 'The key-value tags to assign to the model.' }),
      }),
    )
    .output(TagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20201120ProjectsProjectNameModelsModelVersionStart: t.procedure
    .input(
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
        modelVersion: z
          .string()
          .regex(/([1-9][0-9]*|latest)/)
          .min(1)
          .max(10),
        MinInferenceUnits: z
          .int()
          .min(1)
          .meta({
            description:
              'The minimum number of inference units to use. A single inference unit represents 1 hour of processing. Use a higher number to increase the TPS throughput of your model. You are charged for the number of inference units that you use. ',
          }),
        MaxInferenceUnits: z
          .int()
          .min(1)
          .meta({
            description:
              "The maximum number of inference units to use for auto-scaling the model. If you don't specify a value, Amazon Lookout for Vision doesn't auto-scale the model.",
          })
          .exactOptional(),
      }),
    )
    .output(StartModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20201120ProjectsProjectNameModelsModelVersionStop: t.procedure
    .input(
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
        modelVersion: z
          .string()
          .regex(/([1-9][0-9]*|latest)/)
          .min(1)
          .max(10),
      }),
    )
    .output(StopModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20201120TagsResourceArnTagKeys: t.procedure
    .input(
      z.object({
        resourceArn: z.string().min(1).max(1011),
        tagKeys: z.array(TagKeySchema).min(0).max(200),
      }),
    )
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
