import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { Schema1Schema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Chargestations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          online: Schema.optionalKey(Schema.Boolean),
          active: Schema.optionalKey(Schema.Boolean),
          public: Schema.optionalKey(Schema.Boolean),
          paginate_limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          paginate_page: Schema.optionalKey(Schema.String),
          paginate_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          sort_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('createdAt'))),
          sort_order: Schema.Literals(['desc', 'asc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          'createdAt[$gte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'createdAt[$lte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'updatedAt[$gte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'updatedAt[$lte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          include_location: Schema.optionalKey(Schema.Boolean),
          include_evses: Schema.optionalKey(Schema.Boolean),
          include_organization: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Chargestations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema1Schema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chargestation: Schema.optionalKey(Schema.Struct({})),
          message: Schema.optionalKey(Schema.String),
          ok: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChargestationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          include_location: Schema.optionalKey(Schema.Boolean),
          include_evses: Schema.optionalKey(Schema.Boolean),
          include_organization: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ChargestationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ChargestationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          location: Schema.optionalKey(Schema.String),
          manufacturer: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          protocol: Schema.optionalKey(Schema.String),
          public: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(Schema.String),
          ok: Schema.optionalKey(Schema.Boolean),
          result: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChargestationsIdConnectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          include_evse: Schema.optionalKey(Schema.Boolean),
          include_organization: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Commands: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paginate_limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          paginate_page: Schema.optionalKey(Schema.String),
          paginate_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          sort_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('createdAt'))),
          sort_order: Schema.Literals(['desc', 'asc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          'createdAt[$gte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'createdAt[$lte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'updatedAt[$gte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'updatedAt[$lte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          include_chargestation: Schema.optionalKey(Schema.Boolean),
          include_driver: Schema.optionalKey(Schema.Boolean),
          include_transaction: Schema.optionalKey(Schema.Boolean),
          include_organization: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsCancelreservation: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ reservation: Schema.optionalKey(Schema.String) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(Schema.String),
          ok: Schema.optionalKey(Schema.Boolean),
          result: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsChargingschedule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector: Schema.optionalKey(Schema.String),
          schedule: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                endDate: Schema.optionalKey(Schema.String),
                limit: Schema.optionalKey(Schema.Number),
                startDate: Schema.optionalKey(Schema.String),
                unit: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          command: Schema.optionalKey(Schema.Struct({})),
          message: Schema.optionalKey(Schema.String),
          ok: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CommandsChargingschedule: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          command: Schema.optionalKey(Schema.Struct({})),
          message: Schema.optionalKey(Schema.String),
          ok: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsRemotestart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chargestation: Schema.optionalKey(Schema.String),
          connector: Schema.optionalKey(Schema.String),
          driver: Schema.optionalKey(Schema.String),
          token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          command: Schema.optionalKey(Schema.Struct({})),
          message: Schema.optionalKey(Schema.String),
          ok: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsRemotestop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chargestation: Schema.optionalKey(Schema.String),
          driver: Schema.optionalKey(Schema.String),
          transaction: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsReserve: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chargestation: Schema.optionalKey(Schema.String),
          connector: Schema.optionalKey(Schema.String),
          driver: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
          token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          command: Schema.optionalKey(Schema.Struct({})),
          message: Schema.optionalKey(Schema.String),
          ok: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chargestation: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(Schema.String),
          ok: Schema.optionalKey(Schema.Boolean),
          result: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsUnlockconnector: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chargestation: Schema.optionalKey(Schema.String),
          connector: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          command: Schema.optionalKey(Schema.Struct({})),
          message: Schema.optionalKey(Schema.String),
          ok: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CommandsIdVariables: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1CommandsIdVariables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          value: Schema.optionalKey(Schema.String),
          variable: Schema.optionalKey(
            Schema.Literals([
              'MeterValueSampleInterval',
              'HeartbeatInterval',
              'ConnectionTimeOut',
              'WebSocketPingInterval',
              'TransactionMessageRetryInterval',
              'TransactionMessageAttempts',
            ]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(Schema.String),
          ok: Schema.optionalKey(Schema.Boolean),
          result: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Configurations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paginate_limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          paginate_page: Schema.optionalKey(Schema.String),
          paginate_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          sort_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('createdAt'))),
          sort_order: Schema.Literals(['desc', 'asc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          'createdAt[$gte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'createdAt[$lte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'updatedAt[$gte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'updatedAt[$lte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Configurations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          value: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(Schema.String),
          ok: Schema.optionalKey(Schema.Boolean),
          result: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigurationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Connectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paginate_limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          paginate_page: Schema.optionalKey(Schema.String),
          paginate_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          sort_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('createdAt'))),
          sort_order: Schema.Literals(['desc', 'asc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          'createdAt[$gte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'createdAt[$lte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'updatedAt[$gte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'updatedAt[$lte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          include_evse: Schema.optionalKey(Schema.Boolean),
          include_organization: Schema.optionalKey(Schema.Boolean),
          include_rate: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Connectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chargestation: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.String),
          power: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          power_type: Schema.optionalKey(Schema.String),
          rate: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(Schema.String),
          ok: Schema.optionalKey(Schema.Boolean),
          result: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          include_evse: Schema.optionalKey(Schema.Boolean),
          include_organization: Schema.optionalKey(Schema.Boolean),
          include_rate: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectorsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConnectorsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          chargestation: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.String),
          power: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          power_type: Schema.optionalKey(Schema.String),
          rate: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(Schema.String),
          ok: Schema.optionalKey(Schema.Boolean),
          result: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Drivers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.optionalKey(Schema.Boolean),
          paginate_limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          paginate_page: Schema.optionalKey(Schema.String),
          paginate_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          sort_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('createdAt'))),
          sort_order: Schema.Literals(['desc', 'asc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          'createdAt[$gte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'createdAt[$lte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'updatedAt[$gte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'updatedAt[$lte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          include_tokens: Schema.optionalKey(Schema.Boolean),
          include_group: Schema.optionalKey(Schema.Boolean),
          include_organization: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(Schema.String),
          ok: Schema.optionalKey(Schema.Boolean),
          result: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Drivers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          address: Schema.optionalKey(
            Schema.Struct({
              city: Schema.optionalKey(Schema.String),
              country: Schema.optionalKey(Schema.String),
              postalCode: Schema.optionalKey(Schema.String),
              streetAndNumber: Schema.optionalKey(Schema.String),
            }),
          ),
          email: Schema.optionalKey(Schema.String),
          firstname: Schema.String,
          lastname: Schema.String,
          phone: Schema.optionalKey(
            Schema.Struct({
              home: Schema.optionalKey(Schema.String),
              mobile: Schema.optionalKey(Schema.String),
              work: Schema.optionalKey(Schema.String),
            }),
          ),
          source: Schema.Literals(['physical', 'slack', 'telegram', 'sms']),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(Schema.String),
          ok: Schema.optionalKey(Schema.Boolean),
          result: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DriversId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          include_tokens: Schema.optionalKey(Schema.Boolean),
          include_group: Schema.optionalKey(Schema.Boolean),
          include_organization: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DriversId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DriversId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          active: Schema.optionalKey(Schema.Boolean),
          address: Schema.optionalKey(
            Schema.Struct({
              city: Schema.optionalKey(Schema.String),
              country: Schema.optionalKey(Schema.String),
              postalCode: Schema.optionalKey(Schema.String),
              streetAndNumber: Schema.optionalKey(Schema.String),
            }),
          ),
          email: Schema.optionalKey(Schema.String),
          firstname: Schema.optionalKey(Schema.String),
          lastname: Schema.optionalKey(Schema.String),
          phone: Schema.optionalKey(
            Schema.Struct({
              home: Schema.optionalKey(Schema.String),
              mobile: Schema.optionalKey(Schema.String),
              work: Schema.optionalKey(Schema.String),
            }),
          ),
          source: Schema.optionalKey(Schema.String),
          tokens: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(Schema.String),
          ok: Schema.optionalKey(Schema.Boolean),
          result: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          include_chargestations: Schema.optionalKey(Schema.Boolean),
          include_organization: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1LocationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1LocationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          address: Schema.optionalKey(
            Schema.Struct({
              city: Schema.optionalKey(Schema.String),
              country: Schema.optionalKey(Schema.String),
              postalCode: Schema.optionalKey(Schema.String),
              state: Schema.optionalKey(Schema.String),
              streetAndNumber: Schema.optionalKey(Schema.String),
            }),
          ),
          chargestations: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          coordinates: Schema.optionalKey(
            Schema.Struct({
              latitude: Schema.optionalKey(Schema.Number),
              longitude: Schema.optionalKey(Schema.Number),
            }),
          ),
          openingHours: Schema.optionalKey(
            Schema.Struct({
              '0': Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    endTime: Schema.optionalKey(Schema.String),
                    startTime: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              '1': Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    endTime: Schema.optionalKey(Schema.String),
                    startTime: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              '2': Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    endTime: Schema.optionalKey(Schema.String),
                    startTime: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              '3': Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    endTime: Schema.optionalKey(Schema.String),
                    startTime: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              '4': Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    endTime: Schema.optionalKey(Schema.String),
                    startTime: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              '5': Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    endTime: Schema.optionalKey(Schema.String),
                    startTime: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              '6': Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    endTime: Schema.optionalKey(Schema.String),
                    startTime: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            }),
          ),
          operatorName: Schema.optionalKey(Schema.String),
          timezone: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(Schema.String),
          ok: Schema.optionalKey(Schema.Boolean),
          result: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Locations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paginate_limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          paginate_page: Schema.optionalKey(Schema.String),
          paginate_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          sort_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('createdAt'))),
          sort_order: Schema.Literals(['desc', 'asc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          'createdAt[$gte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'createdAt[$lte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'updatedAt[$gte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'updatedAt[$lte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          include_organization: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Locations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          address: Schema.Struct({
            city: Schema.optionalKey(Schema.String),
            country: Schema.optionalKey(Schema.String),
            postalCode: Schema.optionalKey(Schema.String),
            streetAndNumber: Schema.optionalKey(Schema.String),
          }),
          chargestations: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          coordinates: Schema.Struct({
            latitude: Schema.optionalKey(Schema.Number),
            longitude: Schema.optionalKey(Schema.Number),
          }),
          operatorName: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(Schema.String),
          ok: Schema.optionalKey(Schema.Boolean),
          result: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Organizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paginate_limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          paginate_page: Schema.optionalKey(Schema.String),
          paginate_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          sort_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('createdAt'))),
          sort_order: Schema.Literals(['desc', 'asc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          'createdAt[$gte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'createdAt[$lte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'updatedAt[$gte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'updatedAt[$lte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          include_locations: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, include_locations: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          active: Schema.optionalKey(Schema.Boolean),
          address: Schema.optionalKey(
            Schema.Struct({
              city: Schema.optionalKey(Schema.String),
              country: Schema.optionalKey(Schema.String),
              postalCode: Schema.optionalKey(Schema.String),
              streetAndNumber: Schema.optionalKey(Schema.String),
            }),
          ),
          channels: Schema.optionalKey(
            Schema.Struct({
              slack: Schema.optionalKey(Schema.Struct({})),
              telegram: Schema.optionalKey(Schema.Struct({})),
            }),
          ),
          configurations: Schema.optionalKey(
            Schema.Struct({
              basicAuthEnabled: Schema.optionalKey(Schema.Boolean),
              basicAuthPassword: Schema.optionalKey(Schema.Boolean),
            }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              about: Schema.optionalKey(Schema.String),
              contact: Schema.optionalKey(Schema.String),
              privacy: Schema.optionalKey(Schema.String),
              support: Schema.optionalKey(Schema.String),
            }),
          ),
          locations: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          logo: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          otp: Schema.optionalKey(Schema.String),
          stripe_connected_account_id: Schema.optionalKey(Schema.String),
          stripe_country: Schema.optionalKey(Schema.String),
          stripe_currency: Schema.optionalKey(Schema.String),
          stripe_reserve_amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          support: Schema.optionalKey(
            Schema.Struct({
              business_hours: Schema.optionalKey(Schema.String),
              chat: Schema.optionalKey(
                Schema.Struct({
                  type: Schema.optionalKey(Schema.String),
                  value: Schema.optionalKey(Schema.String),
                }),
              ),
              contact_number: Schema.optionalKey(Schema.String),
              email: Schema.optionalKey(Schema.String),
            }),
          ),
          supportChat: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(Schema.String),
              name: Schema.optionalKey(Schema.String),
            }),
          ),
          theme: Schema.optionalKey(
            Schema.Struct({
              colors: Schema.optionalKey(
                Schema.Struct({
                  primary: Schema.optionalKey(Schema.String),
                  secondary: Schema.optionalKey(Schema.String),
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Realtime: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Reservations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paginate_limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          paginate_page: Schema.optionalKey(Schema.String),
          paginate_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          sort_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('createdAt'))),
          sort_order: Schema.Literals(['desc', 'asc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          'createdAt[$gte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'createdAt[$lte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'updatedAt[$gte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'updatedAt[$lte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          include_chargestation: Schema.optionalKey(Schema.Boolean),
          include_organization: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReservationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          include_chargestation: Schema.optionalKey(Schema.Boolean),
          include_organization: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ReservationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          connector: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          driver: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
          evse: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(Schema.String),
          ok: Schema.optionalKey(Schema.Boolean),
          result: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Tokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paginate_limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          paginate_page: Schema.optionalKey(Schema.String),
          paginate_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          sort_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('createdAt'))),
          sort_order: Schema.Literals(['desc', 'asc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          'createdAt[$gte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'createdAt[$lte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'updatedAt[$gte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'updatedAt[$lte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          include_driver: Schema.optionalKey(Schema.Boolean),
          include_organization: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(Schema.String),
          ok: Schema.optionalKey(Schema.Boolean),
          result: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Tokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          channel: Schema.Literals(['physical', 'slack', 'telegram', 'sms']),
          driver: Schema.String,
          physicalId: Schema.String,
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(Schema.String),
          ok: Schema.optionalKey(Schema.Boolean),
          result: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TokensId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          include_driver: Schema.optionalKey(Schema.Boolean),
          include_organization: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TokensId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1TokensId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          channel: Schema.optionalKey(Schema.Literals(['physical', 'slack', 'telegram', 'sms'])),
          driver: Schema.optionalKey(Schema.String),
          physicalId: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(Schema.String),
          ok: Schema.optionalKey(Schema.Boolean),
          result: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Transactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.Literals(['Started', 'Ended'])),
          paginate_limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          paginate_page: Schema.optionalKey(Schema.String),
          paginate_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          sort_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('createdAt'))),
          sort_order: Schema.Literals(['desc', 'asc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          'createdAt[$gte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'createdAt[$lte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'updatedAt[$gte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'updatedAt[$lte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          include_chargestation: Schema.optionalKey(Schema.Boolean),
          include_evse: Schema.optionalKey(Schema.Boolean),
          include_connector: Schema.optionalKey(Schema.Boolean),
          include_driver: Schema.optionalKey(Schema.Boolean),
          include_token: Schema.optionalKey(Schema.Boolean),
          include_reservation: Schema.optionalKey(Schema.Boolean),
          include_organization: Schema.optionalKey(Schema.Boolean),
          include_rate: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hasNext: Schema.optionalKey(Schema.Boolean),
          hasPrevious: Schema.optionalKey(Schema.Boolean),
          message: Schema.optionalKey(Schema.String),
          ok: Schema.optionalKey(Schema.Boolean),
          result: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TransactionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          include_chargestation: Schema.optionalKey(Schema.Boolean),
          include_evse: Schema.optionalKey(Schema.Boolean),
          include_connector: Schema.optionalKey(Schema.Boolean),
          include_driver: Schema.optionalKey(Schema.Boolean),
          include_token: Schema.optionalKey(Schema.Boolean),
          include_reservation: Schema.optionalKey(Schema.Boolean),
          include_organization: Schema.optionalKey(Schema.Boolean),
          include_rate: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TransactionsIdCost: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Vehicles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.optionalKey(Schema.Boolean),
          paginate_limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          paginate_page: Schema.optionalKey(Schema.String),
          paginate_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          sort_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('createdAt'))),
          sort_order: Schema.Literals(['desc', 'asc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          'createdAt[$gte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'createdAt[$lte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'updatedAt[$gte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'updatedAt[$lte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          include_driver: Schema.optionalKey(Schema.Boolean),
          include_token: Schema.optionalKey(Schema.Boolean),
          include_organization: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(Schema.String),
          ok: Schema.optionalKey(Schema.Boolean),
          result: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VehiclesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          include_driver: Schema.optionalKey(Schema.Boolean),
          include_token: Schema.optionalKey(Schema.Boolean),
          include_organization: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VehiclesIdBattery: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VehiclesIdCharge: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VehiclesIdCharge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, action: Schema.Literals(['START', 'STOP']) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(Schema.String),
          ok: Schema.optionalKey(Schema.Boolean),
          result: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VehiclesIdLocation: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VehiclesIdOdometer: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
