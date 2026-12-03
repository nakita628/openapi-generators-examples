import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          DatasetType: Schema.String.check(
            Schema.isPattern(/train|test/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 10, {
              expected: 'a string of at most 10 characters',
            }),
          ).annotate({
            description:
              'The type of the dataset. Specify <code>train</code> for a training dataset. Specify <code>test</code> for a test dataset.',
          }),
          DatasetSource: Schema.optionalKey(
            Schema.Struct({
              GroundTruthManifest: Schema.optionalKey(
                (() => {
                  const M0 = DatasetGroundTruthManifestSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Location information for the manifest file.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'Information about the location of a manifest file that Amazon Lookout for Vision uses to to create a dataset.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateDatasetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120ProjectsProjectNameModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9\/\+\=]{0,2048}$/),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListModelsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20201120ProjectsProjectNameModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9A-Za-z\.\-_]*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ).annotate({ description: 'A description for the version of the model.' }),
          ),
          OutputConfig: Schema.Struct({
            S3Location: Schema.optionalKey(
              (() => {
                const M0 = S3LocationSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'The S3 location for the output.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          }).annotate({
            description:
              'The S3 location where Amazon Lookout for Vision saves model training files.',
          }),
          KmsKeyId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,2048}$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description:
                'The identifier for your AWS KMS key. The key is used to encrypt training and test images copied into the service for model training. Your source images are unaffected. If this parameter is not specified, the copied images are encrypted by a key that AWS owns and manages.',
            }),
          ),
          Tags: Schema.optionalKey(
            Schema.Array(TagSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(200))
              .annotate({
                description:
                  'A set of tags (key-value pairs) that you want to attach to the model.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateModelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120Projects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9\/\+\=]{0,2048}$/),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListProjectsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20201120Projects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ProjectName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The name for the project.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateProjectResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120ProjectsProjectNameDatasetsDatasetType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          datasetType: Schema.String.check(
            Schema.isPattern(/train|test/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 10, {
              expected: 'a string of at most 10 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeDatasetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20201120ProjectsProjectNameDatasetsDatasetType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          datasetType: Schema.String.check(
            Schema.isPattern(/train|test/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 10, {
              expected: 'a string of at most 10 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteDatasetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120ProjectsProjectNameModelsModelVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          modelVersion: Schema.String.check(
            Schema.isPattern(/([1-9][0-9]*|latest)/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 10, {
              expected: 'a string of at most 10 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeModelResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20201120ProjectsProjectNameModelsModelVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          modelVersion: Schema.String.check(
            Schema.isPattern(/([1-9][0-9]*)/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 10, {
              expected: 'a string of at most 10 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteModelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120ProjectsProjectName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeProjectResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20201120ProjectsProjectName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteProjectResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120ProjectsProjectNameModelpackagingjobsJobName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          jobName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeModelPackagingJobResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20201120ProjectsProjectNameModelsModelVersionDetectContentType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          modelVersion: Schema.String.check(
            Schema.isPattern(/([1-9][0-9]*|latest)/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 10, {
              expected: 'a string of at most 10 characters',
            }),
          ),
          Body: Schema.String.annotate({
            description: 'The unencrypted image bytes that you want to analyze. ',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DetectAnomaliesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120ProjectsProjectNameDatasetsDatasetTypeEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          datasetType: Schema.String.check(
            Schema.isPattern(/train|test/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 10, {
              expected: 'a string of at most 10 characters',
            }),
          ),
          labeled: Schema.optionalKey(Schema.Boolean),
          anomalyClass: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/(normal|anomaly)/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 10, {
                expected: 'a string of at most 10 characters',
              }),
            ),
          ),
          createdBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          createdAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9\/\+\=]{0,2048}$/),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          sourceRefContains: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/.*\S.*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDatasetEntriesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patch20201120ProjectsProjectNameDatasetsDatasetTypeEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          datasetType: Schema.String.check(
            Schema.isPattern(/train|test/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 10, {
              expected: 'a string of at most 10 characters',
            }),
          ),
          Changes: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 10485760, {
              expected: 'a string of at most 10485760 characters',
            }),
          ).annotate({ description: 'The entries to add to the dataset.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateDatasetEntriesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120ProjectsProjectNameModelpackagingjobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9\/\+\=]{0,2048}$/),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListModelPackagingJobsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20201120ProjectsProjectNameModelpackagingjobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          ModelVersion: Schema.String.check(
            Schema.isPattern(/([1-9][0-9]*|latest)/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 10, {
              expected: 'a string of at most 10 characters',
            }),
          ).annotate({
            description: ' The version of the model within the project that you want to package. ',
          }),
          JobName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description:
                "A name for the model packaging job. If you don't supply a value, the service creates a job name for you. ",
            }),
          ),
          Configuration: Schema.Struct({
            Greengrass: Schema.optionalKey(
              (() => {
                const M0 = GreengrassConfigurationSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    ' Configuration information for the AWS IoT Greengrass component in a model packaging job. ',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          }).annotate({
            description:
              ' Configuration information for a Amazon Lookout for Vision model packaging job. For more information, see <a>StartModelPackagingJob</a>. ',
          }),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9-_. ()':,;?]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'A description for the model packaging job. ' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartModelPackagingJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120TagsResourceArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceArn: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1011, {
              expected: 'a string of at most 1011 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTagsForResourceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20201120TagsResourceArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceArn: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1011, {
              expected: 'a string of at most 1011 characters',
            }),
          ),
          Tags: Schema.Array(TagSchema)
            .check(Schema.isMinLength(0), Schema.isMaxLength(200))
            .annotate({ description: 'The key-value tags to assign to the model.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20201120ProjectsProjectNameModelsModelVersionStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          modelVersion: Schema.String.check(
            Schema.isPattern(/([1-9][0-9]*|latest)/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 10, {
              expected: 'a string of at most 10 characters',
            }),
          ),
          MinInferenceUnits: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
          ).annotate({
            description:
              'The minimum number of inference units to use. A single inference unit represents 1 hour of processing. Use a higher number to increase the TPS throughput of your model. You are charged for the number of inference units that you use. ',
          }),
          MaxInferenceUnits: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                "The maximum number of inference units to use for auto-scaling the model. If you don't specify a value, Amazon Lookout for Vision doesn't auto-scale the model.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartModelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20201120ProjectsProjectNameModelsModelVersionStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          modelVersion: Schema.String.check(
            Schema.isPattern(/([1-9][0-9]*|latest)/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 10, {
              expected: 'a string of at most 10 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StopModelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20201120TagsResourceArnTagKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceArn: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1011, {
              expected: 'a string of at most 1011 characters',
            }),
          ),
          tagKeys: Schema.Array(TagKeySchema).check(Schema.isMinLength(0), Schema.isMaxLength(200)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UntagResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
