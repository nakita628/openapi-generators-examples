import { os } from '@orpc/server'
import * as z from 'zod'
import { Schema1Schema } from '../components'

export const getV1Chargestations = os
  .route({
    method: 'GET',
    path: '/v1/chargestations',
    tags: ['Charge Stations'],
    description: 'List all Chargestations',
    successDescription: 'An array of chargestation objects',
  })
  .input(
    z.object({
      organization: z.string().exactOptional(),
      location: z.string().exactOptional(),
      online: z.stringbool().exactOptional(),
      active: z.stringbool().exactOptional(),
      public: z.stringbool().exactOptional(),
      paginate_limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(20)
        .exactOptional(),
      paginate_page: z.string().exactOptional(),
      paginate_enabled: z.stringbool().default(true).exactOptional(),
      sort_by: z.string().default('createdAt').exactOptional(),
      sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
      'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
      'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
      'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
      'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
      include_location: z.stringbool().exactOptional(),
      include_evses: z.stringbool().exactOptional(),
      include_organization: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Chargestations = os
  .route({
    method: 'POST',
    path: '/v1/chargestations',
    tags: ['Charge Stations'],
    description: 'Create a new charge station',
    successStatus: 201,
    successDescription: 'Returns the newly created chargestion object',
  })
  .input(Schema1Schema)
  .output(
    z.object({
      chargestation: z.object({}).exactOptional(),
      message: z.string().exactOptional(),
      ok: z.boolean().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ChargestationsId = os
  .route({
    method: 'GET',
    path: '/v1/chargestations/{id}',
    tags: ['Charge Stations'],
    description: "Get a single charge station's data",
    successDescription: 'Returns a chargestion object',
  })
  .input(
    z.object({
      id: z.string(),
      include_location: z.stringbool().exactOptional(),
      include_evses: z.stringbool().exactOptional(),
      include_organization: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ChargestationsId = os
  .route({
    method: 'DELETE',
    path: '/v1/chargestations/{id}',
    tags: ['Charge Stations'],
    description: 'Use to delete a charge station',
    successDescription: 'Returns the deleted chargestion object',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ChargestationsId = os
  .route({
    method: 'PATCH',
    path: '/v1/chargestations/{id}',
    tags: ['Charge Stations'],
    description: "Update a charge station's data",
    successDescription: 'Returns the updated chargestion object',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ChargestationsIdConnectors = os
  .route({
    method: 'GET',
    path: '/v1/chargestations/{id}/connectors',
    tags: ['Charge Stations'],
    description: 'List connectors for a chargestation',
    successDescription: 'Returns an array of connector objects',
  })
  .input(
    z.object({
      id: z.string(),
      include_evse: z.stringbool().exactOptional(),
      include_organization: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Commands = os
  .route({
    method: 'GET',
    path: '/v1/commands',
    tags: ['Commands'],
    description: 'Get Commands data',
    successDescription: 'Success',
  })
  .input(
    z.object({
      paginate_limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(20)
        .exactOptional(),
      paginate_page: z.string().exactOptional(),
      paginate_enabled: z.stringbool().default(true).exactOptional(),
      sort_by: z.string().default('createdAt').exactOptional(),
      sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
      'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
      'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
      'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
      'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
      include_chargestation: z.stringbool().exactOptional(),
      include_driver: z.stringbool().exactOptional(),
      include_transaction: z.stringbool().exactOptional(),
      include_organization: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CommandsCancelreservation = os
  .route({
    method: 'POST',
    path: '/v1/commands/cancelreservation',
    tags: ['Commands'],
    description:
      'Use to request a delete an existing reservation. The request will wait for the charge station to process the command. It will timeout after 60 seconds.',
    successStatus: 201,
    successDescription: 'A successful response',
  })
  .input(z.object({ reservation: z.string().exactOptional() }))
  .output(
    z.object({
      message: z.string().exactOptional(),
      ok: z.boolean().exactOptional(),
      result: z.object({}).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CommandsChargingschedule = os
  .route({
    method: 'POST',
    path: '/v1/commands/chargingschedule',
    tags: ['Smart Charging'],
    description: 'Set one of charging power or current of a specific chargestation connector',
    successStatus: 201,
    successDescription: 'A successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CommandsChargingschedule = os
  .route({
    method: 'DELETE',
    path: '/v1/commands/chargingschedule',
    tags: ['Smart Charging'],
    description: 'Delete a smart charging schedule',
    successStatus: 201,
    successDescription: 'A successful response',
  })
  .input(z.object({ id: z.string().exactOptional() }))
  .output(
    z.object({
      command: z.object({}).exactOptional(),
      message: z.string().exactOptional(),
      ok: z.boolean().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CommandsRemotestart = os
  .route({
    method: 'POST',
    path: '/v1/commands/remotestart',
    tags: ['Commands'],
    description:
      'Use to request a remote start command. The request will wait for the charge station to process the command. It will timeout after 60 seconds.',
    successStatus: 201,
    successDescription: 'A successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CommandsRemotestop = os
  .route({
    method: 'POST',
    path: '/v1/commands/remotestop',
    tags: ['Commands'],
    description:
      'Use to request a remote stop command. The request will wait for the charge station to process the command. It will timeout after 60 seconds.',
    successStatus: 201,
    successDescription: 'A successful response',
  })
  .input(
    z.object({
      chargestation: z.string().exactOptional(),
      driver: z.string().exactOptional(),
      transaction: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CommandsReserve = os
  .route({
    method: 'POST',
    path: '/v1/commands/reserve',
    tags: ['Commands'],
    description:
      'Use to request a reserve command. The request will wait for the charge station to process the command. It will timeout after 60 seconds.',
    successStatus: 201,
    successDescription: 'A successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CommandsReset = os
  .route({
    method: 'POST',
    path: '/v1/commands/reset',
    tags: ['Commands'],
    description:
      'Use to request a reset command. The request will wait for the charge station to process the command. It will timeout after 60 seconds.',
    successStatus: 201,
    successDescription: 'A successful response',
  })
  .input(z.object({ chargestation: z.string().exactOptional(), type: z.string().exactOptional() }))
  .output(
    z.object({
      message: z.string().exactOptional(),
      ok: z.boolean().exactOptional(),
      result: z.object({}).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CommandsUnlockconnector = os
  .route({
    method: 'POST',
    path: '/v1/commands/unlockconnector',
    tags: ['Commands'],
    description:
      'Use to request an unlock command for a connector. The request will wait for the charge station to process the command. It will timeout after 60 seconds.',
    successStatus: 201,
    successDescription: 'A successful response',
  })
  .input(
    z.object({ chargestation: z.string().exactOptional(), connector: z.string().exactOptional() }),
  )
  .output(
    z.object({
      command: z.object({}).exactOptional(),
      message: z.string().exactOptional(),
      ok: z.boolean().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CommandsIdVariables = os
  .route({
    method: 'GET',
    path: '/v1/commands/{id}/variables',
    tags: ['Commands'],
    description: "Get a charge station's config variables",
    successDescription: 'Returns Cs configurations array',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1CommandsIdVariables = os
  .route({
    method: 'PATCH',
    path: '/v1/commands/{id}/variables',
    tags: ['Commands'],
    description: 'Update config variables for a chargestation',
    successStatus: 201,
    successDescription: 'A successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Configurations = os
  .route({
    method: 'GET',
    path: '/v1/configurations',
    tags: ['Configurations'],
    description: 'Get Configurations data',
    successDescription: 'Success',
  })
  .input(
    z.object({
      paginate_limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(20)
        .exactOptional(),
      paginate_page: z.string().exactOptional(),
      paginate_enabled: z.stringbool().default(true).exactOptional(),
      sort_by: z.string().default('createdAt').exactOptional(),
      sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
      'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
      'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
      'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
      'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Configurations = os
  .route({
    method: 'POST',
    path: '/v1/configurations',
    tags: ['Configurations'],
    description: 'Create connector with parameters',
    successStatus: 201,
    successDescription: 'A successful response',
  })
  .input(z.object({ key: z.string().exactOptional(), value: z.string().exactOptional() }))
  .output(
    z.object({
      message: z.string().exactOptional(),
      ok: z.boolean().exactOptional(),
      result: z.object({}).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConfigurationsId = os
  .route({
    method: 'GET',
    path: '/v1/configurations/{id}',
    tags: ['Configurations'],
    description: 'Get one Configuration data',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Connectors = os
  .route({
    method: 'GET',
    path: '/v1/connectors',
    tags: ['Connectors'],
    description: 'List connectors',
    successDescription: 'Returns an array of connector objects',
  })
  .input(
    z.object({
      paginate_limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(20)
        .exactOptional(),
      paginate_page: z.string().exactOptional(),
      paginate_enabled: z.stringbool().default(true).exactOptional(),
      sort_by: z.string().default('createdAt').exactOptional(),
      sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
      'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
      'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
      'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
      'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
      include_evse: z.stringbool().exactOptional(),
      include_organization: z.stringbool().exactOptional(),
      include_rate: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Connectors = os
  .route({
    method: 'POST',
    path: '/v1/connectors',
    tags: ['Connectors'],
    description: 'Create a new connector',
    successDescription: 'Returns the new connector object',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConnectorsId = os
  .route({
    method: 'GET',
    path: '/v1/connectors/{id}',
    tags: ['Connectors'],
    description: 'Get a connector',
    successDescription: 'Returns a connector object',
  })
  .input(
    z.object({
      id: z.string(),
      include_evse: z.stringbool().exactOptional(),
      include_organization: z.stringbool().exactOptional(),
      include_rate: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ConnectorsId = os
  .route({
    method: 'DELETE',
    path: '/v1/connectors/{id}',
    tags: ['Connectors'],
    description: 'Delete a connector',
    successDescription: 'Returns the deleted connector object',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ConnectorsId = os
  .route({
    method: 'PATCH',
    path: '/v1/connectors/{id}',
    tags: ['Connectors'],
    description: "Update a connector's data",
    successStatus: 201,
    successDescription: 'Returns the updated connector object',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Drivers = os
  .route({
    method: 'GET',
    path: '/v1/drivers',
    tags: ['Drivers'],
    description: 'List all drivers',
    successDescription: 'Returns a list of driver objects',
  })
  .input(
    z.object({
      active: z.stringbool().exactOptional(),
      paginate_limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(20)
        .exactOptional(),
      paginate_page: z.string().exactOptional(),
      paginate_enabled: z.stringbool().default(true).exactOptional(),
      sort_by: z.string().default('createdAt').exactOptional(),
      sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
      'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
      'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
      'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
      'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
      include_tokens: z.stringbool().exactOptional(),
      include_group: z.stringbool().exactOptional(),
      include_organization: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.object({
      message: z.string().exactOptional(),
      ok: z.boolean().exactOptional(),
      result: z.array(z.any()).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Drivers = os
  .route({
    method: 'POST',
    path: '/v1/drivers',
    tags: ['Drivers'],
    description: 'Create a new driver',
    successDescription: 'Returns the newly created driver object',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DriversId = os
  .route({
    method: 'GET',
    path: '/v1/drivers/{id}',
    tags: ['Drivers'],
    description: "Get a driver's data",
    successDescription: 'Returns a driver object',
  })
  .input(
    z.object({
      id: z.string(),
      include_tokens: z.stringbool().exactOptional(),
      include_group: z.stringbool().exactOptional(),
      include_organization: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1DriversId = os
  .route({
    method: 'DELETE',
    path: '/v1/drivers/{id}',
    tags: ['Drivers'],
    description: 'Delete a driver',
    successDescription: 'Returns the deleted driver object',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1DriversId = os
  .route({
    method: 'PATCH',
    path: '/v1/drivers/{id}',
    tags: ['Drivers'],
    description: "Update a driver's data",
    successDescription: 'Returns the updated driver object',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1LocationId = os
  .route({
    method: 'GET',
    path: '/v1/location/{id}',
    tags: ['Locations'],
    description: "Get a location's data",
    successDescription: 'Returns a location object',
  })
  .input(
    z.object({
      id: z.string(),
      include_chargestations: z.stringbool().exactOptional(),
      include_organization: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1LocationId = os
  .route({
    method: 'DELETE',
    path: '/v1/location/{id}',
    tags: ['Locations'],
    description: 'Delete a location',
    successDescription: 'Returns the deleted location object',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1LocationId = os
  .route({
    method: 'PATCH',
    path: '/v1/location/{id}',
    tags: ['Locations'],
    description: "Update a location's data",
    successDescription: 'Returns the updated location object',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Locations = os
  .route({
    method: 'GET',
    path: '/v1/locations',
    tags: ['Locations'],
    description: 'Get Locations data',
    successDescription: 'Success',
  })
  .input(
    z.object({
      paginate_limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(20)
        .exactOptional(),
      paginate_page: z.string().exactOptional(),
      paginate_enabled: z.stringbool().default(true).exactOptional(),
      sort_by: z.string().default('createdAt').exactOptional(),
      sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
      'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
      'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
      'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
      'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
      include_organization: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Locations = os
  .route({
    method: 'POST',
    path: '/v1/locations',
    tags: ['Locations'],
    description: 'Create a new location',
    successDescription: 'Returns the newly created location object',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Organizations = os
  .route({
    method: 'GET',
    path: '/v1/organizations',
    tags: ['Organizations'],
    description: 'Get an array of all Organizations',
    successDescription: 'Returns an array of Organization Objects',
  })
  .input(
    z.object({
      paginate_limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(20)
        .exactOptional(),
      paginate_page: z.string().exactOptional(),
      paginate_enabled: z.stringbool().default(true).exactOptional(),
      sort_by: z.string().default('createdAt').exactOptional(),
      sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
      'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
      'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
      'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
      'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
      include_locations: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsId = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{id}',
    tags: ['Organizations'],
    description: "Get one organization's data by id",
    successDescription: 'Returns an Organization Object',
  })
  .input(z.object({ id: z.string(), include_locations: z.stringbool().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1OrganizationsId = os
  .route({
    method: 'PATCH',
    path: '/v1/organizations/{id}',
    tags: ['Organizations'],
    description: "Update an organization's data",
    successStatus: 201,
    successDescription: 'Returns the modified Organization Object',
  })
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
            .object({ primary: z.string().exactOptional(), secondary: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Realtime = os
  .route({
    method: 'GET',
    path: '/v1/realtime',
    tags: ['Realtime'],
    description: 'Use to request a Websockets handshake',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Reservations = os
  .route({
    method: 'GET',
    path: '/v1/reservations',
    tags: ['Reservations'],
    description: 'Get Reservations data',
    successDescription: 'Success',
  })
  .input(
    z.object({
      paginate_limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(20)
        .exactOptional(),
      paginate_page: z.string().exactOptional(),
      paginate_enabled: z.stringbool().default(true).exactOptional(),
      sort_by: z.string().default('createdAt').exactOptional(),
      sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
      'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
      'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
      'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
      'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
      include_chargestation: z.stringbool().exactOptional(),
      include_organization: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ReservationsId = os
  .route({
    method: 'GET',
    path: '/v1/reservations/{id}',
    tags: ['Reservations'],
    description: 'Get one reservation data',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.string(),
      include_chargestation: z.stringbool().exactOptional(),
      include_organization: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ReservationsId = os
  .route({
    method: 'PATCH',
    path: '/v1/reservations/{id}',
    tags: ['Reservations'],
    description:
      'Use to request a update an existing reservation. The request will wait for the charge station to process the command. It will timeout after 60 seconds.',
    successStatus: 201,
    successDescription: 'A successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Tokens = os
  .route({
    method: 'GET',
    path: '/v1/tokens',
    tags: ['Tokens'],
    description: 'List tokens',
    successDescription: 'Returns an array of token objects',
  })
  .input(
    z.object({
      paginate_limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(20)
        .exactOptional(),
      paginate_page: z.string().exactOptional(),
      paginate_enabled: z.stringbool().default(true).exactOptional(),
      sort_by: z.string().default('createdAt').exactOptional(),
      sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
      'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
      'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
      'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
      'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
      include_driver: z.stringbool().exactOptional(),
      include_organization: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.object({
      message: z.string().exactOptional(),
      ok: z.boolean().exactOptional(),
      result: z.array(z.any()).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Tokens = os
  .route({
    method: 'POST',
    path: '/v1/tokens',
    tags: ['Tokens'],
    description: 'Create a new token',
    successStatus: 201,
    successDescription: 'Returns a newly created token object',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TokensId = os
  .route({
    method: 'GET',
    path: '/v1/tokens/{id}',
    tags: ['Tokens'],
    description: "Get a single token's data",
    successDescription: 'Returns a token object',
  })
  .input(
    z.object({
      id: z.string(),
      include_driver: z.stringbool().exactOptional(),
      include_organization: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TokensId = os
  .route({
    method: 'DELETE',
    path: '/v1/tokens/{id}',
    tags: ['Tokens'],
    description: 'Use to delete a token',
    successDescription: 'Returns the deleted token object',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1TokensId = os
  .route({
    method: 'PATCH',
    path: '/v1/tokens/{id}',
    tags: ['Tokens'],
    description: 'Update a token',
    successStatus: 201,
    successDescription: 'Returns the updated token',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Transactions = os
  .route({
    method: 'GET',
    path: '/v1/transactions',
    tags: ['Transactions'],
    description: 'Get a list of transactions',
    successDescription: 'Returns an array of transaction objects',
  })
  .input(
    z.object({
      status: z.enum(['Started', 'Ended']).exactOptional(),
      paginate_limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(20)
        .exactOptional(),
      paginate_page: z.string().exactOptional(),
      paginate_enabled: z.stringbool().default(true).exactOptional(),
      sort_by: z.string().default('createdAt').exactOptional(),
      sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
      'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
      'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
      'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
      'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
      include_chargestation: z.stringbool().exactOptional(),
      include_evse: z.stringbool().exactOptional(),
      include_connector: z.stringbool().exactOptional(),
      include_driver: z.stringbool().exactOptional(),
      include_token: z.stringbool().exactOptional(),
      include_reservation: z.stringbool().exactOptional(),
      include_organization: z.stringbool().exactOptional(),
      include_rate: z.stringbool().exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TransactionsId = os
  .route({
    method: 'GET',
    path: '/v1/transactions/{id}',
    tags: ['Transactions'],
    description: 'Get a specific transaction',
    successDescription: 'Returns a transaction object',
  })
  .input(
    z.object({
      id: z.string(),
      include_chargestation: z.stringbool().exactOptional(),
      include_evse: z.stringbool().exactOptional(),
      include_connector: z.stringbool().exactOptional(),
      include_driver: z.stringbool().exactOptional(),
      include_token: z.stringbool().exactOptional(),
      include_reservation: z.stringbool().exactOptional(),
      include_organization: z.stringbool().exactOptional(),
      include_rate: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TransactionsIdCost = os
  .route({
    method: 'GET',
    path: '/v1/transactions/{id}/cost',
    tags: ['Transactions'],
    description: "Get a specific transaction's cost",
    successDescription: "Returns a transaction's cost object",
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Vehicles = os
  .route({
    method: 'GET',
    path: '/v1/vehicles',
    tags: ['Vehicles'],
    description: 'List all vehicles',
    successDescription: 'Returns a list of vehicle objects',
  })
  .input(
    z.object({
      active: z.stringbool().exactOptional(),
      paginate_limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(20)
        .exactOptional(),
      paginate_page: z.string().exactOptional(),
      paginate_enabled: z.stringbool().default(true).exactOptional(),
      sort_by: z.string().default('createdAt').exactOptional(),
      sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
      'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
      'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
      'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
      'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
      include_driver: z.stringbool().exactOptional(),
      include_token: z.stringbool().exactOptional(),
      include_organization: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.object({
      message: z.string().exactOptional(),
      ok: z.boolean().exactOptional(),
      result: z.array(z.any()).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1VehiclesId = os
  .route({
    method: 'GET',
    path: '/v1/vehicles/{id}',
    tags: ['Vehicles'],
    description: "Get a vehicle's data",
    successDescription: 'Returns a vehicle object',
  })
  .input(
    z.object({
      id: z.string(),
      include_driver: z.stringbool().exactOptional(),
      include_token: z.stringbool().exactOptional(),
      include_organization: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1VehiclesIdBattery = os
  .route({
    method: 'GET',
    path: '/v1/vehicles/{id}/battery',
    tags: ['Vehicles'],
    description: "Get a vehicle's battery",
    successDescription: 'Returns a vehicle object',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1VehiclesIdCharge = os
  .route({
    method: 'GET',
    path: '/v1/vehicles/{id}/charge',
    tags: ['Vehicles'],
    description: "Get a vehicle's charge",
    successDescription: 'Returns a vehicle object',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1VehiclesIdCharge = os
  .route({
    method: 'POST',
    path: '/v1/vehicles/{id}/charge',
    tags: ['Vehicles'],
    description: 'Change charge',
    successDescription: 'Returns the status of the command',
  })
  .input(z.object({ id: z.string(), action: z.enum(['START', 'STOP']) }))
  .output(
    z.object({
      message: z.string().exactOptional(),
      ok: z.boolean().exactOptional(),
      result: z.object({}).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1VehiclesIdLocation = os
  .route({
    method: 'GET',
    path: '/v1/vehicles/{id}/location',
    tags: ['Vehicles'],
    description: "Get a vehicle's location",
    successDescription: 'Returns a vehicle object',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1VehiclesIdOdometer = os
  .route({
    method: 'GET',
    path: '/v1/vehicles/{id}/odometer',
    tags: ['Vehicles'],
    description: "Get a vehicle's odometer",
    successDescription: 'Returns a vehicle object',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
