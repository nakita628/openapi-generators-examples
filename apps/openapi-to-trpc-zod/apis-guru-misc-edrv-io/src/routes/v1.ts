import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { Schema1Schema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Chargestations: t.procedure
    .input(
      z.object({
        organization: z.string().exactOptional(),
        location: z.string().exactOptional(),
        online: z.boolean().exactOptional(),
        active: z.boolean().exactOptional(),
        public: z.boolean().exactOptional(),
        paginate_limit: z.int().min(1).max(1000).default(20).exactOptional(),
        paginate_page: z.string().exactOptional(),
        paginate_enabled: z.boolean().default(true).exactOptional(),
        sort_by: z.string().default('createdAt').exactOptional(),
        sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        include_location: z.boolean().exactOptional(),
        include_evses: z.boolean().exactOptional(),
        include_organization: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Chargestations: t.procedure
    .input(Schema1Schema)
    .output(
      z.object({
        chargestation: z.object({}).exactOptional(),
        message: z.string().exactOptional(),
        ok: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChargestationsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        include_location: z.boolean().exactOptional(),
        include_evses: z.boolean().exactOptional(),
        include_organization: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ChargestationsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1ChargestationsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        location: z.string().exactOptional(),
        manufacturer: z.string().exactOptional(),
        model: z.string().exactOptional(),
        protocol: z.string().exactOptional(),
        public: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        message: z.string().exactOptional(),
        ok: z.boolean().exactOptional(),
        result: z.object({}).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChargestationsIdConnectors: t.procedure
    .input(
      z.object({
        id: z.string(),
        include_evse: z.boolean().exactOptional(),
        include_organization: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Commands: t.procedure
    .input(
      z.object({
        paginate_limit: z.int().min(1).max(1000).default(20).exactOptional(),
        paginate_page: z.string().exactOptional(),
        paginate_enabled: z.boolean().default(true).exactOptional(),
        sort_by: z.string().default('createdAt').exactOptional(),
        sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        include_chargestation: z.boolean().exactOptional(),
        include_driver: z.boolean().exactOptional(),
        include_transaction: z.boolean().exactOptional(),
        include_organization: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsCancelreservation: t.procedure
    .input(z.object({ reservation: z.string().exactOptional() }))
    .output(
      z.object({
        message: z.string().exactOptional(),
        ok: z.boolean().exactOptional(),
        result: z.object({}).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsChargingschedule: t.procedure
    .input(
      z.object({
        connector: z.string().exactOptional(),
        schedule: z
          .array(
            z.object({
              endDate: z.string().exactOptional(),
              limit: z.number().exactOptional(),
              startDate: z.string().exactOptional(),
              unit: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        command: z.object({}).exactOptional(),
        message: z.string().exactOptional(),
        ok: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CommandsChargingschedule: t.procedure
    .input(z.object({ id: z.string().exactOptional() }))
    .output(
      z.object({
        command: z.object({}).exactOptional(),
        message: z.string().exactOptional(),
        ok: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsRemotestart: t.procedure
    .input(
      z.object({
        chargestation: z.string().exactOptional(),
        connector: z.string().exactOptional(),
        driver: z.string().exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        command: z.object({}).exactOptional(),
        message: z.string().exactOptional(),
        ok: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsRemotestop: t.procedure
    .input(
      z.object({
        chargestation: z.string().exactOptional(),
        driver: z.string().exactOptional(),
        transaction: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsReserve: t.procedure
    .input(
      z.object({
        chargestation: z.string().exactOptional(),
        connector: z.string().exactOptional(),
        driver: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        command: z.object({}).exactOptional(),
        message: z.string().exactOptional(),
        ok: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsReset: t.procedure
    .input(
      z.object({ chargestation: z.string().exactOptional(), type: z.string().exactOptional() }),
    )
    .output(
      z.object({
        message: z.string().exactOptional(),
        ok: z.boolean().exactOptional(),
        result: z.object({}).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsUnlockconnector: t.procedure
    .input(
      z.object({
        chargestation: z.string().exactOptional(),
        connector: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        command: z.object({}).exactOptional(),
        message: z.string().exactOptional(),
        ok: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CommandsIdVariables: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1CommandsIdVariables: t.procedure
    .input(
      z.object({
        id: z.string(),
        value: z.string().exactOptional(),
        variable: z
          .enum([
            'MeterValueSampleInterval',
            'HeartbeatInterval',
            'ConnectionTimeOut',
            'WebSocketPingInterval',
            'TransactionMessageRetryInterval',
            'TransactionMessageAttempts',
          ])
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        message: z.string().exactOptional(),
        ok: z.boolean().exactOptional(),
        result: z.object({}).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Configurations: t.procedure
    .input(
      z.object({
        paginate_limit: z.int().min(1).max(1000).default(20).exactOptional(),
        paginate_page: z.string().exactOptional(),
        paginate_enabled: z.boolean().default(true).exactOptional(),
        sort_by: z.string().default('createdAt').exactOptional(),
        sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Configurations: t.procedure
    .input(z.object({ key: z.string().exactOptional(), value: z.string().exactOptional() }))
    .output(
      z.object({
        message: z.string().exactOptional(),
        ok: z.boolean().exactOptional(),
        result: z.object({}).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigurationsId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Connectors: t.procedure
    .input(
      z.object({
        paginate_limit: z.int().min(1).max(1000).default(20).exactOptional(),
        paginate_page: z.string().exactOptional(),
        paginate_enabled: z.boolean().default(true).exactOptional(),
        sort_by: z.string().default('createdAt').exactOptional(),
        sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        include_evse: z.boolean().exactOptional(),
        include_organization: z.boolean().exactOptional(),
        include_rate: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Connectors: t.procedure
    .input(
      z.object({
        chargestation: z.string().exactOptional(),
        format: z.string().exactOptional(),
        power: z.int().exactOptional(),
        power_type: z.string().exactOptional(),
        rate: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        message: z.string().exactOptional(),
        ok: z.boolean().exactOptional(),
        result: z.object({}).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        include_evse: z.boolean().exactOptional(),
        include_organization: z.boolean().exactOptional(),
        include_rate: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectorsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1ConnectorsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        chargestation: z.string().exactOptional(),
        format: z.string().exactOptional(),
        power: z.int().exactOptional(),
        power_type: z.string().exactOptional(),
        rate: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        message: z.string().exactOptional(),
        ok: z.boolean().exactOptional(),
        result: z.object({}).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Drivers: t.procedure
    .input(
      z.object({
        active: z.boolean().exactOptional(),
        paginate_limit: z.int().min(1).max(1000).default(20).exactOptional(),
        paginate_page: z.string().exactOptional(),
        paginate_enabled: z.boolean().default(true).exactOptional(),
        sort_by: z.string().default('createdAt').exactOptional(),
        sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        include_tokens: z.boolean().exactOptional(),
        include_group: z.boolean().exactOptional(),
        include_organization: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        message: z.string().exactOptional(),
        ok: z.boolean().exactOptional(),
        result: z.array(z.any()).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Drivers: t.procedure
    .input(
      z.object({
        active: z.boolean().default(true).exactOptional(),
        address: z
          .object({
            city: z.string().exactOptional(),
            country: z.string().exactOptional(),
            postalCode: z.string().exactOptional(),
            streetAndNumber: z.string().exactOptional(),
          })
          .exactOptional(),
        email: z.string().exactOptional(),
        firstname: z.string(),
        lastname: z.string(),
        phone: z
          .object({
            home: z.string().exactOptional(),
            mobile: z.string().exactOptional(),
            work: z.string().exactOptional(),
          })
          .exactOptional(),
        source: z.enum(['physical', 'slack', 'telegram', 'sms']),
      }),
    )
    .output(
      z.object({
        message: z.string().exactOptional(),
        ok: z.boolean().exactOptional(),
        result: z.object({}).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DriversId: t.procedure
    .input(
      z.object({
        id: z.string(),
        include_tokens: z.boolean().exactOptional(),
        include_group: z.boolean().exactOptional(),
        include_organization: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DriversId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1DriversId: t.procedure
    .input(
      z.object({
        id: z.string(),
        active: z.boolean().exactOptional(),
        address: z
          .object({
            city: z.string().exactOptional(),
            country: z.string().exactOptional(),
            postalCode: z.string().exactOptional(),
            streetAndNumber: z.string().exactOptional(),
          })
          .exactOptional(),
        email: z.string().exactOptional(),
        firstname: z.string().exactOptional(),
        lastname: z.string().exactOptional(),
        phone: z
          .object({
            home: z.string().exactOptional(),
            mobile: z.string().exactOptional(),
            work: z.string().exactOptional(),
          })
          .exactOptional(),
        source: z.string().exactOptional(),
        tokens: z.array(z.any()).exactOptional(),
      }),
    )
    .output(
      z.object({
        message: z.string().exactOptional(),
        ok: z.boolean().exactOptional(),
        result: z.array(z.any()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationId: t.procedure
    .input(
      z.object({
        id: z.string(),
        include_chargestations: z.boolean().exactOptional(),
        include_organization: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1LocationId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1LocationId: t.procedure
    .input(
      z.object({
        id: z.string(),
        active: z.boolean().default(true).exactOptional(),
        address: z
          .object({
            city: z.string().exactOptional(),
            country: z.string().exactOptional(),
            postalCode: z.string().exactOptional(),
            state: z.string().exactOptional(),
            streetAndNumber: z.string().exactOptional(),
          })
          .exactOptional(),
        chargestations: z.array(z.any()).exactOptional(),
        coordinates: z
          .object({ latitude: z.number().exactOptional(), longitude: z.number().exactOptional() })
          .exactOptional(),
        openingHours: z
          .object({
            '0': z
              .array(
                z.object({
                  endTime: z.string().exactOptional(),
                  startTime: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            '1': z
              .array(
                z.object({
                  endTime: z.string().exactOptional(),
                  startTime: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            '2': z
              .array(
                z.object({
                  endTime: z.string().exactOptional(),
                  startTime: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            '3': z
              .array(
                z.object({
                  endTime: z.string().exactOptional(),
                  startTime: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            '4': z
              .array(
                z.object({
                  endTime: z.string().exactOptional(),
                  startTime: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            '5': z
              .array(
                z.object({
                  endTime: z.string().exactOptional(),
                  startTime: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            '6': z
              .array(
                z.object({
                  endTime: z.string().exactOptional(),
                  startTime: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        operatorName: z.string().exactOptional(),
        timezone: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        message: z.string().exactOptional(),
        ok: z.boolean().exactOptional(),
        result: z.array(z.any()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Locations: t.procedure
    .input(
      z.object({
        paginate_limit: z.int().min(1).max(1000).default(20).exactOptional(),
        paginate_page: z.string().exactOptional(),
        paginate_enabled: z.boolean().default(true).exactOptional(),
        sort_by: z.string().default('createdAt').exactOptional(),
        sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        include_organization: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Locations: t.procedure
    .input(
      z.object({
        active: z.boolean().default(true).exactOptional(),
        address: z.object({
          city: z.string().exactOptional(),
          country: z.string().exactOptional(),
          postalCode: z.string().exactOptional(),
          streetAndNumber: z.string().exactOptional(),
        }),
        chargestations: z.array(z.any()).exactOptional(),
        coordinates: z.object({
          latitude: z.number().exactOptional(),
          longitude: z.number().exactOptional(),
        }),
        operatorName: z.string(),
      }),
    )
    .output(
      z.object({
        message: z.string().exactOptional(),
        ok: z.boolean().exactOptional(),
        result: z.object({}).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Organizations: t.procedure
    .input(
      z.object({
        paginate_limit: z.int().min(1).max(1000).default(20).exactOptional(),
        paginate_page: z.string().exactOptional(),
        paginate_enabled: z.boolean().default(true).exactOptional(),
        sort_by: z.string().default('createdAt').exactOptional(),
        sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        include_locations: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsId: t.procedure
    .input(z.object({ id: z.string(), include_locations: z.boolean().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        active: z.boolean().exactOptional(),
        address: z
          .object({
            city: z.string().exactOptional(),
            country: z.string().exactOptional(),
            postalCode: z.string().exactOptional(),
            streetAndNumber: z.string().exactOptional(),
          })
          .exactOptional(),
        channels: z
          .object({ slack: z.object({}).exactOptional(), telegram: z.object({}).exactOptional() })
          .exactOptional(),
        configurations: z
          .object({
            basicAuthEnabled: z.boolean().exactOptional(),
            basicAuthPassword: z.boolean().exactOptional(),
          })
          .exactOptional(),
        links: z
          .object({
            about: z.string().exactOptional(),
            contact: z.string().exactOptional(),
            privacy: z.string().exactOptional(),
            support: z.string().exactOptional(),
          })
          .exactOptional(),
        locations: z.array(z.any()).exactOptional(),
        logo: z.string().exactOptional(),
        name: z.string().exactOptional(),
        otp: z.string().exactOptional(),
        stripe_connected_account_id: z.string().exactOptional(),
        stripe_country: z.string().exactOptional(),
        stripe_currency: z.string().exactOptional(),
        stripe_reserve_amount: z.int().exactOptional(),
        support: z
          .object({
            business_hours: z.string().exactOptional(),
            chat: z
              .object({ type: z.string().exactOptional(), value: z.string().exactOptional() })
              .exactOptional(),
            contact_number: z.string().exactOptional(),
            email: z.string().exactOptional(),
          })
          .exactOptional(),
        supportChat: z
          .object({ id: z.string().exactOptional(), name: z.string().exactOptional() })
          .exactOptional(),
        theme: z
          .object({
            colors: z
              .object({
                primary: z.string().exactOptional(),
                secondary: z.string().exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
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
      z.object({
        paginate_limit: z.int().min(1).max(1000).default(20).exactOptional(),
        paginate_page: z.string().exactOptional(),
        paginate_enabled: z.boolean().default(true).exactOptional(),
        sort_by: z.string().default('createdAt').exactOptional(),
        sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        include_chargestation: z.boolean().exactOptional(),
        include_organization: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReservationsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        include_chargestation: z.boolean().exactOptional(),
        include_organization: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ReservationsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        connector: z.int().min(1).exactOptional(),
        driver: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        evse: z.int().min(1).exactOptional(),
      }),
    )
    .output(
      z.object({
        message: z.string().exactOptional(),
        ok: z.boolean().exactOptional(),
        result: z.object({}).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Tokens: t.procedure
    .input(
      z.object({
        paginate_limit: z.int().min(1).max(1000).default(20).exactOptional(),
        paginate_page: z.string().exactOptional(),
        paginate_enabled: z.boolean().default(true).exactOptional(),
        sort_by: z.string().default('createdAt').exactOptional(),
        sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        include_driver: z.boolean().exactOptional(),
        include_organization: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        message: z.string().exactOptional(),
        ok: z.boolean().exactOptional(),
        result: z.array(z.any()).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Tokens: t.procedure
    .input(
      z.object({
        active: z.boolean().default(true),
        channel: z.enum(['physical', 'slack', 'telegram', 'sms']),
        driver: z.string(),
        physicalId: z.string(),
        type: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        message: z.string().exactOptional(),
        ok: z.boolean().exactOptional(),
        result: z.array(z.any()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TokensId: t.procedure
    .input(
      z.object({
        id: z.string(),
        include_driver: z.boolean().exactOptional(),
        include_organization: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TokensId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1TokensId: t.procedure
    .input(
      z.object({
        id: z.string(),
        active: z.boolean().default(true).exactOptional(),
        channel: z.enum(['physical', 'slack', 'telegram', 'sms']).exactOptional(),
        driver: z.string().exactOptional(),
        physicalId: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        message: z.string().exactOptional(),
        ok: z.boolean().exactOptional(),
        result: z.array(z.any()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Transactions: t.procedure
    .input(
      z.object({
        status: z.enum(['Started', 'Ended']).exactOptional(),
        paginate_limit: z.int().min(1).max(1000).default(20).exactOptional(),
        paginate_page: z.string().exactOptional(),
        paginate_enabled: z.boolean().default(true).exactOptional(),
        sort_by: z.string().default('createdAt').exactOptional(),
        sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        include_chargestation: z.boolean().exactOptional(),
        include_evse: z.boolean().exactOptional(),
        include_connector: z.boolean().exactOptional(),
        include_driver: z.boolean().exactOptional(),
        include_token: z.boolean().exactOptional(),
        include_reservation: z.boolean().exactOptional(),
        include_organization: z.boolean().exactOptional(),
        include_rate: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        hasNext: z.boolean().exactOptional(),
        hasPrevious: z.boolean().exactOptional(),
        message: z.string().exactOptional(),
        ok: z.boolean().exactOptional(),
        result: z.array(z.any()).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TransactionsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        include_chargestation: z.boolean().exactOptional(),
        include_evse: z.boolean().exactOptional(),
        include_connector: z.boolean().exactOptional(),
        include_driver: z.boolean().exactOptional(),
        include_token: z.boolean().exactOptional(),
        include_reservation: z.boolean().exactOptional(),
        include_organization: z.boolean().exactOptional(),
        include_rate: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TransactionsIdCost: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Vehicles: t.procedure
    .input(
      z.object({
        active: z.boolean().exactOptional(),
        paginate_limit: z.int().min(1).max(1000).default(20).exactOptional(),
        paginate_page: z.string().exactOptional(),
        paginate_enabled: z.boolean().default(true).exactOptional(),
        sort_by: z.string().default('createdAt').exactOptional(),
        sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        include_driver: z.boolean().exactOptional(),
        include_token: z.boolean().exactOptional(),
        include_organization: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        message: z.string().exactOptional(),
        ok: z.boolean().exactOptional(),
        result: z.array(z.any()).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VehiclesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        include_driver: z.boolean().exactOptional(),
        include_token: z.boolean().exactOptional(),
        include_organization: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VehiclesIdBattery: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1VehiclesIdCharge: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1VehiclesIdCharge: t.procedure
    .input(z.object({ id: z.string(), action: z.enum(['START', 'STOP']) }))
    .output(
      z.object({
        message: z.string().exactOptional(),
        ok: z.boolean().exactOptional(),
        result: z.object({}).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VehiclesIdLocation: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1VehiclesIdOdometer: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
