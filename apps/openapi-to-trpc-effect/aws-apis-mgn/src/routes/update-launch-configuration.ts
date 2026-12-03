import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  BooleanSchema,
  BoundedStringSchema,
  CloudWatchLogGroupNameSchema,
  LaunchConfigurationSchema,
  PostLaunchActionsDeploymentTypeSchema,
  S3LogBucketNameSchema,
  SsmDocumentsSchema,
} from '../components'

const t = initTRPC.create()

export const UpdateLaunchConfigurationRouter = t.router({
  postUpdateLaunchConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bootMode: Schema.optionalKey(
            Schema.Literals(['LEGACY_BIOS', 'UEFI']).annotate({
              description: 'Update Launch configuration boot mode request.',
            }),
          ),
          copyPrivateIp: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Update Launch configuration copy Private IP request.',
            }),
          ),
          copyTags: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Update Launch configuration copy Tags request.',
            }),
          ),
          enableMapAutoTagging: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable map auto tagging.' }),
          ),
          launchDisposition: Schema.optionalKey(
            Schema.Literals(['STOPPED', 'STARTED']).annotate({
              description: 'Update Launch configuration launch disposition request.',
            }),
          ),
          licensing: Schema.optionalKey(
            Schema.Struct({
              osByol: Schema.optionalKey(
                (() => {
                  const M0 = BooleanSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Configure BYOL OS licensing.',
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
            }).annotate({ description: 'Configure Licensing.' }),
          ),
          mapAutoTaggingMpeID: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'Launch configuration map auto tagging MPE ID.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Update Launch configuration name request.' }),
          ),
          postLaunchActions: Schema.optionalKey(
            Schema.Struct({
              cloudWatchLogGroupName: Schema.optionalKey(
                (() => {
                  const M0 = CloudWatchLogGroupNameSchema
                  const M1 = Schema.Unknown.annotate({
                    description: "AWS Systems Manager Command's CloudWatch log group name.",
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
              deployment: Schema.optionalKey(
                (() => {
                  const M0 = PostLaunchActionsDeploymentTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Deployment type in which AWS Systems Manager Documents will be executed.',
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
              s3LogBucket: Schema.optionalKey(
                (() => {
                  const M0 = S3LogBucketNameSchema
                  const M1 = Schema.Unknown.annotate({
                    description: "AWS Systems Manager Command's logs S3 log bucket.",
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
              s3OutputKeyPrefix: Schema.optionalKey(
                (() => {
                  const M0 = BoundedStringSchema
                  const M1 = Schema.Unknown.annotate({
                    description: "AWS Systems Manager Command's logs S3 output key prefix.",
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
              ssmDocuments: Schema.optionalKey(
                (() => {
                  const M0 = SsmDocumentsSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'AWS Systems Manager Documents.',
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
              description: 'Post Launch Actions to executed on the Test or Cutover instance.',
            }),
          ),
          sourceServerID: Schema.String.check(
            Schema.isPattern(/^s-[0-9a-zA-Z]{17}$/),
            Schema.makeFilter((input) => [...input].length === 19, {
              expected: 'a string of 19 characters',
            }),
          ).annotate({ description: 'Update Launch configuration by Source Server ID request.' }),
          targetInstanceTypeRightSizingMethod: Schema.optionalKey(
            Schema.Literals(['NONE', 'BASIC']).annotate({
              description: 'Update Launch configuration Target instance right sizing request.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LaunchConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
