import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateVpcRouter = t.router({
  getActionCreateVpc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CidrBlock: Schema.optionalKey(Schema.String),
          AmazonProvidedIpv6CidrBlock: Schema.optionalKey(Schema.Boolean),
          Ipv6Pool: Schema.optionalKey(Schema.String),
          Ipv6CidrBlock: Schema.optionalKey(Schema.String),
          Ipv4IpamPoolId: Schema.optionalKey(Schema.String),
          Ipv4NetmaskLength: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Ipv6IpamPoolId: Schema.optionalKey(Schema.String),
          Ipv6NetmaskLength: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          DryRun: Schema.optionalKey(Schema.Boolean),
          InstanceTenancy: Schema.optionalKey(Schema.Literals(['default', 'dedicated', 'host'])),
          Ipv6CidrBlockNetworkBorderGroup: Schema.optionalKey(Schema.String),
          TagSpecification: Schema.optionalKey(
            Schema.Array(
              (() => {
                const M0 = TagSpecificationSchema
                const M1 = Schema.Unknown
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
          ),
          Action: Schema.Literal('CreateVpc'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVpc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateVpc'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
