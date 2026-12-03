import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { Schema1Schema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Chargestations: t.procedure
    .input(
      v.object({
        organization: v.optional(v.string()),
        location: v.optional(v.string()),
        online: v.optional(v.boolean()),
        active: v.optional(v.boolean()),
        public: v.optional(v.boolean()),
        paginate_limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          20,
        ),
        paginate_page: v.optional(v.string()),
        paginate_enabled: v.optional(v.boolean(), true),
        sort_by: v.optional(v.string(), 'createdAt'),
        sort_order: v.optional(v.picklist(['desc', 'asc']), 'desc'),
        'createdAt[$gte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'createdAt[$lte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'updatedAt[$gte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'updatedAt[$lte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        include_location: v.optional(v.boolean()),
        include_evses: v.optional(v.boolean()),
        include_organization: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Chargestations: t.procedure
    .input(Schema1Schema)
    .output(
      v.partial(v.object({ chargestation: v.object({}), message: v.string(), ok: v.boolean() })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChargestationsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        include_location: v.optional(v.boolean()),
        include_evses: v.optional(v.boolean()),
        include_organization: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ChargestationsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1ChargestationsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        location: v.optional(v.string()),
        manufacturer: v.optional(v.string()),
        model: v.optional(v.string()),
        protocol: v.optional(v.string()),
        public: v.optional(v.boolean()),
      }),
    )
    .output(v.partial(v.object({ message: v.string(), ok: v.boolean(), result: v.object({}) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChargestationsIdConnectors: t.procedure
    .input(
      v.object({
        id: v.string(),
        include_evse: v.optional(v.boolean()),
        include_organization: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Commands: t.procedure
    .input(
      v.object({
        paginate_limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          20,
        ),
        paginate_page: v.optional(v.string()),
        paginate_enabled: v.optional(v.boolean(), true),
        sort_by: v.optional(v.string(), 'createdAt'),
        sort_order: v.optional(v.picklist(['desc', 'asc']), 'desc'),
        'createdAt[$gte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'createdAt[$lte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'updatedAt[$gte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'updatedAt[$lte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        include_chargestation: v.optional(v.boolean()),
        include_driver: v.optional(v.boolean()),
        include_transaction: v.optional(v.boolean()),
        include_organization: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsCancelreservation: t.procedure
    .input(v.partial(v.object({ reservation: v.string() })))
    .output(v.partial(v.object({ message: v.string(), ok: v.boolean(), result: v.object({}) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsChargingschedule: t.procedure
    .input(
      v.partial(
        v.object({
          connector: v.string(),
          schedule: v.array(
            v.partial(
              v.object({
                endDate: v.string(),
                limit: v.number(),
                startDate: v.string(),
                unit: v.string(),
              }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ command: v.object({}), message: v.string(), ok: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CommandsChargingschedule: t.procedure
    .input(v.partial(v.object({ id: v.string() })))
    .output(v.partial(v.object({ command: v.object({}), message: v.string(), ok: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsRemotestart: t.procedure
    .input(
      v.partial(
        v.object({
          chargestation: v.string(),
          connector: v.string(),
          driver: v.string(),
          token: v.string(),
        }),
      ),
    )
    .output(v.partial(v.object({ command: v.object({}), message: v.string(), ok: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsRemotestop: t.procedure
    .input(
      v.partial(
        v.object({ chargestation: v.string(), driver: v.string(), transaction: v.string() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsReserve: t.procedure
    .input(
      v.partial(
        v.object({
          chargestation: v.string(),
          connector: v.string(),
          driver: v.string(),
          endDate: v.string(),
          token: v.string(),
        }),
      ),
    )
    .output(v.partial(v.object({ command: v.object({}), message: v.string(), ok: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsReset: t.procedure
    .input(v.partial(v.object({ chargestation: v.string(), type: v.string() })))
    .output(v.partial(v.object({ message: v.string(), ok: v.boolean(), result: v.object({}) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsUnlockconnector: t.procedure
    .input(v.partial(v.object({ chargestation: v.string(), connector: v.string() })))
    .output(v.partial(v.object({ command: v.object({}), message: v.string(), ok: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CommandsIdVariables: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1CommandsIdVariables: t.procedure
    .input(
      v.object({
        id: v.string(),
        value: v.optional(v.string()),
        variable: v.optional(
          v.picklist([
            'MeterValueSampleInterval',
            'HeartbeatInterval',
            'ConnectionTimeOut',
            'WebSocketPingInterval',
            'TransactionMessageRetryInterval',
            'TransactionMessageAttempts',
          ]),
        ),
      }),
    )
    .output(v.partial(v.object({ message: v.string(), ok: v.boolean(), result: v.object({}) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Configurations: t.procedure
    .input(
      v.object({
        paginate_limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          20,
        ),
        paginate_page: v.optional(v.string()),
        paginate_enabled: v.optional(v.boolean(), true),
        sort_by: v.optional(v.string(), 'createdAt'),
        sort_order: v.optional(v.picklist(['desc', 'asc']), 'desc'),
        'createdAt[$gte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'createdAt[$lte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'updatedAt[$gte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'updatedAt[$lte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Configurations: t.procedure
    .input(v.partial(v.object({ key: v.string(), value: v.string() })))
    .output(v.partial(v.object({ message: v.string(), ok: v.boolean(), result: v.object({}) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigurationsId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Connectors: t.procedure
    .input(
      v.object({
        paginate_limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          20,
        ),
        paginate_page: v.optional(v.string()),
        paginate_enabled: v.optional(v.boolean(), true),
        sort_by: v.optional(v.string(), 'createdAt'),
        sort_order: v.optional(v.picklist(['desc', 'asc']), 'desc'),
        'createdAt[$gte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'createdAt[$lte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'updatedAt[$gte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'updatedAt[$lte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        include_evse: v.optional(v.boolean()),
        include_organization: v.optional(v.boolean()),
        include_rate: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Connectors: t.procedure
    .input(
      v.partial(
        v.object({
          chargestation: v.string(),
          format: v.string(),
          power: v.pipe(v.number(), v.integer()),
          power_type: v.string(),
          rate: v.string(),
          type: v.string(),
        }),
      ),
    )
    .output(v.partial(v.object({ message: v.string(), ok: v.boolean(), result: v.object({}) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        include_evse: v.optional(v.boolean()),
        include_organization: v.optional(v.boolean()),
        include_rate: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectorsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1ConnectorsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        chargestation: v.optional(v.string()),
        format: v.optional(v.string()),
        power: v.optional(v.pipe(v.number(), v.integer())),
        power_type: v.optional(v.string()),
        rate: v.optional(v.string()),
        type: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ message: v.string(), ok: v.boolean(), result: v.object({}) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Drivers: t.procedure
    .input(
      v.object({
        active: v.optional(v.boolean()),
        paginate_limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          20,
        ),
        paginate_page: v.optional(v.string()),
        paginate_enabled: v.optional(v.boolean(), true),
        sort_by: v.optional(v.string(), 'createdAt'),
        sort_order: v.optional(v.picklist(['desc', 'asc']), 'desc'),
        'createdAt[$gte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'createdAt[$lte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'updatedAt[$gte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'updatedAt[$lte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        include_tokens: v.optional(v.boolean()),
        include_group: v.optional(v.boolean()),
        include_organization: v.optional(v.boolean()),
      }),
    )
    .output(v.partial(v.object({ message: v.string(), ok: v.boolean(), result: v.array(v.any()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Drivers: t.procedure
    .input(
      v.object({
        active: v.optional(v.boolean(), true),
        address: v.optional(
          v.partial(
            v.object({
              city: v.string(),
              country: v.string(),
              postalCode: v.string(),
              streetAndNumber: v.string(),
            }),
          ),
        ),
        email: v.optional(v.string()),
        firstname: v.string(),
        lastname: v.string(),
        phone: v.optional(
          v.partial(v.object({ home: v.string(), mobile: v.string(), work: v.string() })),
        ),
        source: v.picklist(['physical', 'slack', 'telegram', 'sms']),
      }),
    )
    .output(v.partial(v.object({ message: v.string(), ok: v.boolean(), result: v.object({}) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DriversId: t.procedure
    .input(
      v.object({
        id: v.string(),
        include_tokens: v.optional(v.boolean()),
        include_group: v.optional(v.boolean()),
        include_organization: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DriversId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1DriversId: t.procedure
    .input(
      v.object({
        id: v.string(),
        active: v.optional(v.boolean()),
        address: v.optional(
          v.partial(
            v.object({
              city: v.string(),
              country: v.string(),
              postalCode: v.string(),
              streetAndNumber: v.string(),
            }),
          ),
        ),
        email: v.optional(v.string()),
        firstname: v.optional(v.string()),
        lastname: v.optional(v.string()),
        phone: v.optional(
          v.partial(v.object({ home: v.string(), mobile: v.string(), work: v.string() })),
        ),
        source: v.optional(v.string()),
        tokens: v.optional(v.array(v.any())),
      }),
    )
    .output(v.partial(v.object({ message: v.string(), ok: v.boolean(), result: v.array(v.any()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationId: t.procedure
    .input(
      v.object({
        id: v.string(),
        include_chargestations: v.optional(v.boolean()),
        include_organization: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1LocationId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1LocationId: t.procedure
    .input(
      v.object({
        id: v.string(),
        active: v.optional(v.boolean(), true),
        address: v.optional(
          v.partial(
            v.object({
              city: v.string(),
              country: v.string(),
              postalCode: v.string(),
              state: v.string(),
              streetAndNumber: v.string(),
            }),
          ),
        ),
        chargestations: v.optional(v.array(v.any())),
        coordinates: v.optional(
          v.partial(v.object({ latitude: v.number(), longitude: v.number() })),
        ),
        openingHours: v.optional(
          v.partial(
            v.object({
              '0': v.array(v.partial(v.object({ endTime: v.string(), startTime: v.string() }))),
              '1': v.array(v.partial(v.object({ endTime: v.string(), startTime: v.string() }))),
              '2': v.array(v.partial(v.object({ endTime: v.string(), startTime: v.string() }))),
              '3': v.array(v.partial(v.object({ endTime: v.string(), startTime: v.string() }))),
              '4': v.array(v.partial(v.object({ endTime: v.string(), startTime: v.string() }))),
              '5': v.array(v.partial(v.object({ endTime: v.string(), startTime: v.string() }))),
              '6': v.array(v.partial(v.object({ endTime: v.string(), startTime: v.string() }))),
            }),
          ),
        ),
        operatorName: v.optional(v.string()),
        timezone: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ message: v.string(), ok: v.boolean(), result: v.array(v.any()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Locations: t.procedure
    .input(
      v.object({
        paginate_limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          20,
        ),
        paginate_page: v.optional(v.string()),
        paginate_enabled: v.optional(v.boolean(), true),
        sort_by: v.optional(v.string(), 'createdAt'),
        sort_order: v.optional(v.picklist(['desc', 'asc']), 'desc'),
        'createdAt[$gte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'createdAt[$lte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'updatedAt[$gte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'updatedAt[$lte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        include_organization: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Locations: t.procedure
    .input(
      v.object({
        active: v.optional(v.boolean(), true),
        address: v.partial(
          v.object({
            city: v.string(),
            country: v.string(),
            postalCode: v.string(),
            streetAndNumber: v.string(),
          }),
        ),
        chargestations: v.optional(v.array(v.any())),
        coordinates: v.partial(v.object({ latitude: v.number(), longitude: v.number() })),
        operatorName: v.string(),
      }),
    )
    .output(v.partial(v.object({ message: v.string(), ok: v.boolean(), result: v.object({}) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Organizations: t.procedure
    .input(
      v.object({
        paginate_limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          20,
        ),
        paginate_page: v.optional(v.string()),
        paginate_enabled: v.optional(v.boolean(), true),
        sort_by: v.optional(v.string(), 'createdAt'),
        sort_order: v.optional(v.picklist(['desc', 'asc']), 'desc'),
        'createdAt[$gte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'createdAt[$lte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'updatedAt[$gte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'updatedAt[$lte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        include_locations: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsId: t.procedure
    .input(v.object({ id: v.string(), include_locations: v.optional(v.boolean()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        active: v.optional(v.boolean()),
        address: v.optional(
          v.partial(
            v.object({
              city: v.string(),
              country: v.string(),
              postalCode: v.string(),
              streetAndNumber: v.string(),
            }),
          ),
        ),
        channels: v.optional(v.partial(v.object({ slack: v.object({}), telegram: v.object({}) }))),
        configurations: v.optional(
          v.partial(v.object({ basicAuthEnabled: v.boolean(), basicAuthPassword: v.boolean() })),
        ),
        links: v.optional(
          v.partial(
            v.object({
              about: v.string(),
              contact: v.string(),
              privacy: v.string(),
              support: v.string(),
            }),
          ),
        ),
        locations: v.optional(v.array(v.any())),
        logo: v.optional(v.string()),
        name: v.optional(v.string()),
        otp: v.optional(v.string()),
        stripe_connected_account_id: v.optional(v.string()),
        stripe_country: v.optional(v.string()),
        stripe_currency: v.optional(v.string()),
        stripe_reserve_amount: v.optional(v.pipe(v.number(), v.integer())),
        support: v.optional(
          v.partial(
            v.object({
              business_hours: v.string(),
              chat: v.partial(v.object({ type: v.string(), value: v.string() })),
              contact_number: v.string(),
              email: v.string(),
            }),
          ),
        ),
        supportChat: v.optional(v.partial(v.object({ id: v.string(), name: v.string() }))),
        theme: v.optional(
          v.partial(
            v.object({
              colors: v.partial(v.object({ primary: v.string(), secondary: v.string() })),
            }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Realtime: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Reservations: t.procedure
    .input(
      v.object({
        paginate_limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          20,
        ),
        paginate_page: v.optional(v.string()),
        paginate_enabled: v.optional(v.boolean(), true),
        sort_by: v.optional(v.string(), 'createdAt'),
        sort_order: v.optional(v.picklist(['desc', 'asc']), 'desc'),
        'createdAt[$gte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'createdAt[$lte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'updatedAt[$gte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'updatedAt[$lte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        include_chargestation: v.optional(v.boolean()),
        include_organization: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReservationsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        include_chargestation: v.optional(v.boolean()),
        include_organization: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ReservationsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        connector: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        driver: v.optional(v.string()),
        endDate: v.optional(v.string()),
        evse: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
      }),
    )
    .output(v.partial(v.object({ message: v.string(), ok: v.boolean(), result: v.object({}) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Tokens: t.procedure
    .input(
      v.object({
        paginate_limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          20,
        ),
        paginate_page: v.optional(v.string()),
        paginate_enabled: v.optional(v.boolean(), true),
        sort_by: v.optional(v.string(), 'createdAt'),
        sort_order: v.optional(v.picklist(['desc', 'asc']), 'desc'),
        'createdAt[$gte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'createdAt[$lte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'updatedAt[$gte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'updatedAt[$lte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        include_driver: v.optional(v.boolean()),
        include_organization: v.optional(v.boolean()),
      }),
    )
    .output(v.partial(v.object({ message: v.string(), ok: v.boolean(), result: v.array(v.any()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Tokens: t.procedure
    .input(
      v.object({
        active: v.optional(v.boolean(), true),
        channel: v.picklist(['physical', 'slack', 'telegram', 'sms']),
        driver: v.string(),
        physicalId: v.string(),
        type: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ message: v.string(), ok: v.boolean(), result: v.array(v.any()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TokensId: t.procedure
    .input(
      v.object({
        id: v.string(),
        include_driver: v.optional(v.boolean()),
        include_organization: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TokensId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1TokensId: t.procedure
    .input(
      v.object({
        id: v.string(),
        active: v.optional(v.boolean(), true),
        channel: v.optional(v.picklist(['physical', 'slack', 'telegram', 'sms'])),
        driver: v.optional(v.string()),
        physicalId: v.optional(v.string()),
        type: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ message: v.string(), ok: v.boolean(), result: v.array(v.any()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Transactions: t.procedure
    .input(
      v.object({
        status: v.optional(v.picklist(['Started', 'Ended'])),
        paginate_limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          20,
        ),
        paginate_page: v.optional(v.string()),
        paginate_enabled: v.optional(v.boolean(), true),
        sort_by: v.optional(v.string(), 'createdAt'),
        sort_order: v.optional(v.picklist(['desc', 'asc']), 'desc'),
        'createdAt[$gte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'createdAt[$lte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'updatedAt[$gte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'updatedAt[$lte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        include_chargestation: v.optional(v.boolean()),
        include_evse: v.optional(v.boolean()),
        include_connector: v.optional(v.boolean()),
        include_driver: v.optional(v.boolean()),
        include_token: v.optional(v.boolean()),
        include_reservation: v.optional(v.boolean()),
        include_organization: v.optional(v.boolean()),
        include_rate: v.optional(v.boolean()),
      }),
    )
    .output(
      v.partial(
        v.object({
          hasNext: v.boolean(),
          hasPrevious: v.boolean(),
          message: v.string(),
          ok: v.boolean(),
          result: v.array(v.any()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TransactionsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        include_chargestation: v.optional(v.boolean()),
        include_evse: v.optional(v.boolean()),
        include_connector: v.optional(v.boolean()),
        include_driver: v.optional(v.boolean()),
        include_token: v.optional(v.boolean()),
        include_reservation: v.optional(v.boolean()),
        include_organization: v.optional(v.boolean()),
        include_rate: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TransactionsIdCost: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Vehicles: t.procedure
    .input(
      v.object({
        active: v.optional(v.boolean()),
        paginate_limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          20,
        ),
        paginate_page: v.optional(v.string()),
        paginate_enabled: v.optional(v.boolean(), true),
        sort_by: v.optional(v.string(), 'createdAt'),
        sort_order: v.optional(v.picklist(['desc', 'asc']), 'desc'),
        'createdAt[$gte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'createdAt[$lte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'updatedAt[$gte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'updatedAt[$lte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        include_driver: v.optional(v.boolean()),
        include_token: v.optional(v.boolean()),
        include_organization: v.optional(v.boolean()),
      }),
    )
    .output(v.partial(v.object({ message: v.string(), ok: v.boolean(), result: v.array(v.any()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VehiclesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        include_driver: v.optional(v.boolean()),
        include_token: v.optional(v.boolean()),
        include_organization: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VehiclesIdBattery: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1VehiclesIdCharge: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1VehiclesIdCharge: t.procedure
    .input(v.object({ id: v.string(), action: v.picklist(['START', 'STOP']) }))
    .output(v.partial(v.object({ message: v.string(), ok: v.boolean(), result: v.object({}) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VehiclesIdLocation: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1VehiclesIdOdometer: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
