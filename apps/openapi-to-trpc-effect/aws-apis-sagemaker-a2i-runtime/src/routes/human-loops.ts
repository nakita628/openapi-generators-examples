import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  ContentClassifiersSchema,
  DeleteHumanLoopResponseSchema,
  DescribeHumanLoopResponseSchema,
  InputContentSchema,
  StartHumanLoopResponseSchema,
  StopHumanLoopResponseSchema,
} from '../components'

const t = initTRPC.create()

export const humanLoopsRouter = t.router({
  getHumanLoopsHumanLoopName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          HumanLoopName: Schema.String.check(
            Schema.isPattern(/^[a-z0-9](-*[a-z0-9])*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 63, {
              expected: 'a string of at most 63 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeHumanLoopResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHumanLoopsHumanLoopName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          HumanLoopName: Schema.String.check(
            Schema.isPattern(/^[a-z0-9](-*[a-z0-9])*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 63, {
              expected: 'a string of at most 63 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteHumanLoopResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHumanLoops: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          HumanLoopName: Schema.String.check(
            Schema.isPattern(/^[a-z0-9](-*[a-z0-9])*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 63, {
              expected: 'a string of at most 63 characters',
            }),
          ).annotate({ description: 'The name of the human loop.' }),
          FlowDefinitionArn: Schema.String.check(
            Schema.isPattern(/arn:aws[a-z\-]*:sagemaker:[a-z0-9\-]*:[0-9]{12}:flow-definition\/.*/),
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({
            description:
              'The Amazon Resource Name (ARN) of the flow definition associated with this human loop.',
          }),
          HumanLoopInput: Schema.Struct({
            InputContent: Schema.optionalKey(
              (() => {
                const M0 = InputContentSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'Serialized input from the human loop. The input must be a string representation of a file in JSON format.',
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
          }).annotate({ description: 'An object containing the human loop input in JSON format.' }),
          DataAttributes: Schema.optionalKey(
            Schema.Struct({
              ContentClassifiers: Schema.optionalKey(
                (() => {
                  const M0 = ContentClassifiersSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>Declares that your content is free of personally identifiable information or adult content.</p> <p>Amazon SageMaker can restrict the Amazon Mechanical Turk workers who can view your task based on this information.</p>',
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
                'Attributes of the data specified by the customer. Use these to describe the data to be labeled.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartHumanLoopResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHumanLoopsStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          HumanLoopName: Schema.String.check(
            Schema.isPattern(/^[a-z0-9](-*[a-z0-9])*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 63, {
              expected: 'a string of at most 63 characters',
            }),
          ).annotate({ description: 'The name of the human loop that you want to stop.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StopHumanLoopResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
