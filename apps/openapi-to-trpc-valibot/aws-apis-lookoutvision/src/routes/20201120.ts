import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        DatasetType: v.pipe(
          v.pipe(v.string(), v.regex(/train|test/), v.minCodePoints(1), v.maxCodePoints(10)),
          v.description(
            'The type of the dataset. Specify <code>train</code> for a training dataset. Specify <code>test</code> for a test dataset.',
          ),
        ),
        DatasetSource: v.optional(
          v.pipe(
            v.partial(
              v.object({
                GroundTruthManifest: v.intersect([
                  DatasetGroundTruthManifestSchema,
                  v.pipe(v.any(), v.description('Location information for the manifest file.')),
                ]),
              }),
            ),
            v.description(
              'Information about the location of a manifest file that Amazon Lookout for Vision uses to to create a dataset.',
            ),
          ),
        ),
      }),
    )
    .output(CreateDatasetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120ProjectsProjectNameModels: t.procedure
    .input(
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        nextToken: v.optional(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\/\+\=]{0,2048}$/), v.maxCodePoints(2048)),
        ),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20201120ProjectsProjectNameModels: t.procedure
    .input(
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[0-9A-Za-z\.\-_]*/),
              v.minCodePoints(1),
              v.maxCodePoints(500),
            ),
            v.description('A description for the version of the model.'),
          ),
        ),
        OutputConfig: v.pipe(
          v.partial(
            v.object({
              S3Location: v.intersect([
                S3LocationSchema,
                v.pipe(v.any(), v.description('The S3 location for the output.')),
              ]),
            }),
          ),
          v.description(
            'The S3 location where Amazon Lookout for Vision saves model training files.',
          ),
        ),
        KmsKeyId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,2048}$/),
              v.minCodePoints(1),
              v.maxCodePoints(2048),
            ),
            v.description(
              'The identifier for your AWS KMS key. The key is used to encrypt training and test images copied into the service for model training. Your source images are unaffected. If this parameter is not specified, the copied images are encrypted by a key that AWS owns and manages.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description('A set of tags (key-value pairs) that you want to attach to the model.'),
          ),
        ),
      }),
    )
    .output(CreateModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120Projects: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\/\+\=]{0,2048}$/),
            v.maxCodePoints(2048),
          ),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListProjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20201120Projects: t.procedure
    .input(
      v.object({
        ProjectName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The name for the project.'),
        ),
      }),
    )
    .output(CreateProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120ProjectsProjectNameDatasetsDatasetType: t.procedure
    .input(
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        datasetType: v.pipe(
          v.string(),
          v.regex(/train|test/),
          v.minCodePoints(1),
          v.maxCodePoints(10),
        ),
      }),
    )
    .output(DescribeDatasetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20201120ProjectsProjectNameDatasetsDatasetType: t.procedure
    .input(
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        datasetType: v.pipe(
          v.string(),
          v.regex(/train|test/),
          v.minCodePoints(1),
          v.maxCodePoints(10),
        ),
      }),
    )
    .output(DeleteDatasetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120ProjectsProjectNameModelsModelVersion: t.procedure
    .input(
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        modelVersion: v.pipe(
          v.string(),
          v.regex(/([1-9][0-9]*|latest)/),
          v.minCodePoints(1),
          v.maxCodePoints(10),
        ),
      }),
    )
    .output(DescribeModelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20201120ProjectsProjectNameModelsModelVersion: t.procedure
    .input(
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        modelVersion: v.pipe(
          v.string(),
          v.regex(/([1-9][0-9]*)/),
          v.minCodePoints(1),
          v.maxCodePoints(10),
        ),
      }),
    )
    .output(DeleteModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120ProjectsProjectName: t.procedure
    .input(
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    )
    .output(DescribeProjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20201120ProjectsProjectName: t.procedure
    .input(
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    )
    .output(DeleteProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120ProjectsProjectNameModelpackagingjobsJobName: t.procedure
    .input(
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        jobName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    )
    .output(DescribeModelPackagingJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20201120ProjectsProjectNameModelsModelVersionDetectContentType: t.procedure
    .input(
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        modelVersion: v.pipe(
          v.string(),
          v.regex(/([1-9][0-9]*|latest)/),
          v.minCodePoints(1),
          v.maxCodePoints(10),
        ),
        Body: v.pipe(
          v.string(),
          v.description('The unencrypted image bytes that you want to analyze. '),
        ),
      }),
    )
    .output(DetectAnomaliesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120ProjectsProjectNameDatasetsDatasetTypeEntries: t.procedure
    .input(
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        datasetType: v.pipe(
          v.string(),
          v.regex(/train|test/),
          v.minCodePoints(1),
          v.maxCodePoints(10),
        ),
        labeled: v.optional(v.boolean()),
        anomalyClass: v.optional(
          v.pipe(v.string(), v.regex(/(normal|anomaly)/), v.minCodePoints(1), v.maxCodePoints(10)),
        ),
        createdBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        nextToken: v.optional(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\/\+\=]{0,2048}$/), v.maxCodePoints(2048)),
        ),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        sourceRefContains: v.optional(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(2048)),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListDatasetEntriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patch20201120ProjectsProjectNameDatasetsDatasetTypeEntries: t.procedure
    .input(
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        datasetType: v.pipe(
          v.string(),
          v.regex(/train|test/),
          v.minCodePoints(1),
          v.maxCodePoints(10),
        ),
        Changes: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10485760)),
          v.description('The entries to add to the dataset.'),
        ),
      }),
    )
    .output(UpdateDatasetEntriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120ProjectsProjectNameModelpackagingjobs: t.procedure
    .input(
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        nextToken: v.optional(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\/\+\=]{0,2048}$/), v.maxCodePoints(2048)),
        ),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListModelPackagingJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20201120ProjectsProjectNameModelpackagingjobs: t.procedure
    .input(
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        ModelVersion: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/([1-9][0-9]*|latest)/),
            v.minCodePoints(1),
            v.maxCodePoints(10),
          ),
          v.description(' The version of the model within the project that you want to package. '),
        ),
        JobName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[a-zA-Z0-9-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description(
              "A name for the model packaging job. If you don't supply a value, the service creates a job name for you. ",
            ),
          ),
        ),
        Configuration: v.pipe(
          v.partial(
            v.object({
              Greengrass: v.intersect([
                GreengrassConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' Configuration information for the AWS IoT Greengrass component in a model packaging job. ',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            ' Configuration information for a Amazon Lookout for Vision model packaging job. For more information, see <a>StartModelPackagingJob</a>. ',
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9-_. ()':,;?]+/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description('A description for the model packaging job. '),
          ),
        ),
      }),
    )
    .output(StartModelPackagingJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120TagsResourceArn: t.procedure
    .input(v.object({ resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)) }))
    .output(ListTagsForResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20201120TagsResourceArn: t.procedure
    .input(
      v.object({
        resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
        Tags: v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
          v.description('The key-value tags to assign to the model.'),
        ),
      }),
    )
    .output(TagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20201120ProjectsProjectNameModelsModelVersionStart: t.procedure
    .input(
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        modelVersion: v.pipe(
          v.string(),
          v.regex(/([1-9][0-9]*|latest)/),
          v.minCodePoints(1),
          v.maxCodePoints(10),
        ),
        MinInferenceUnits: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'The minimum number of inference units to use. A single inference unit represents 1 hour of processing. Use a higher number to increase the TPS throughput of your model. You are charged for the number of inference units that you use. ',
          ),
        ),
        MaxInferenceUnits: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              "The maximum number of inference units to use for auto-scaling the model. If you don't specify a value, Amazon Lookout for Vision doesn't auto-scale the model.",
            ),
          ),
        ),
      }),
    )
    .output(StartModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20201120ProjectsProjectNameModelsModelVersionStop: t.procedure
    .input(
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        modelVersion: v.pipe(
          v.string(),
          v.regex(/([1-9][0-9]*|latest)/),
          v.minCodePoints(1),
          v.maxCodePoints(10),
        ),
      }),
    )
    .output(StopModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20201120TagsResourceArnTagKeys: t.procedure
    .input(
      v.object({
        resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
        tagKeys: v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200)),
      }),
    )
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
