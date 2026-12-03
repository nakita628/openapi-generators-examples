import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionAllocateHostsRouter = t.router({
  getActionAllocateHosts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AutoPlacement: Schema.optionalKey(Schema.Literals(['on', 'off'])),
          AvailabilityZone: Schema.String,
          ClientToken: Schema.optionalKey(Schema.String),
          InstanceType: Schema.optionalKey(Schema.String),
          InstanceFamily: Schema.optionalKey(Schema.String),
          Quantity: Schema.Number.check(Schema.isInt()),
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
          HostRecovery: Schema.optionalKey(Schema.Literals(['on', 'off'])),
          OutpostArn: Schema.optionalKey(Schema.String),
          HostMaintenance: Schema.optionalKey(Schema.Literals(['on', 'off'])),
          Action: Schema.Literal('AllocateHosts'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAllocateHosts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('AllocateHosts'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
