import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { BooleanSchema, CreateProfilingGroupResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const profilingGroupsClientTokenRouter = t.router({
  postProfilingGroupsClientToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientToken: Schema.String.check(
            Schema.isPattern(/^[\w-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          agentOrchestrationConfig: Schema.optionalKey(
            Schema.Struct({
              profilingEnabled: Schema.optionalKey(
                (() => {
                  const M0 = BooleanSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      ' A <code>Boolean</code> that specifies whether the profiling agent collects profiling data or not. Set to <code>true</code> to enable profiling. ',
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
                ' Specifies whether profiling is enabled or disabled for a profiling group. It is used by <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a> to enable or disable profiling for a profiling group. ',
            }),
          ),
          computePlatform: Schema.optionalKey(
            Schema.Literals(['Default', 'AWSLambda']).annotate({
              description:
                ' The compute platform of the profiling group. Use <code>AWSLambda</code> if your application runs on AWS Lambda. Use <code>Default</code> if your application runs on a compute platform that is not AWS Lambda, such an Amazon EC2 instance, an on-premises server, or a different platform. If not specified, <code>Default</code> is used. ',
            }),
          ),
          profilingGroupName: Schema.String.check(
            Schema.isPattern(/^[\w-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The name of the profiling group to create.' }),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description: ' A list of tags to add to the created profiling group. ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateProfilingGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
