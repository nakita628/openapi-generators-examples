import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateCapacityReservationRouter = t.router({
  getActionCreateCapacityReservation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClientToken: Schema.optionalKey(Schema.String),
          InstanceType: Schema.String,
          InstancePlatform: Schema.Literals([
            'Linux/UNIX',
            'Red Hat Enterprise Linux',
            'SUSE Linux',
            'Windows',
            'Windows with SQL Server',
            'Windows with SQL Server Enterprise',
            'Windows with SQL Server Standard',
            'Windows with SQL Server Web',
            'Linux with SQL Server Standard',
            'Linux with SQL Server Web',
            'Linux with SQL Server Enterprise',
            'RHEL with SQL Server Standard',
            'RHEL with SQL Server Enterprise',
            'RHEL with SQL Server Web',
            'RHEL with HA',
            'RHEL with HA and SQL Server Standard',
            'RHEL with HA and SQL Server Enterprise',
          ]),
          AvailabilityZone: Schema.optionalKey(Schema.String),
          AvailabilityZoneId: Schema.optionalKey(Schema.String),
          Tenancy: Schema.optionalKey(Schema.Literals(['default', 'dedicated'])),
          InstanceCount: Schema.Number.check(Schema.isInt()),
          EbsOptimized: Schema.optionalKey(Schema.Boolean),
          EphemeralStorage: Schema.optionalKey(Schema.Boolean),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          EndDateType: Schema.optionalKey(Schema.Literals(['unlimited', 'limited'])),
          InstanceMatchCriteria: Schema.optionalKey(Schema.Literals(['open', 'targeted'])),
          TagSpecifications: Schema.optionalKey(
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
          DryRun: Schema.optionalKey(Schema.Boolean),
          OutpostArn: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/op-[a-f0-9]{17}$/,
              ),
            ),
          ),
          PlacementGroupArn: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^arn:aws([a-z-]+)?:ec2:[a-z\d-]+:\d{12}:placement-group\/([^\s].+[^\s]){1,255}$/,
              ),
            ),
          ),
          Action: Schema.Literal('CreateCapacityReservation'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateCapacityReservation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateCapacityReservation'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
