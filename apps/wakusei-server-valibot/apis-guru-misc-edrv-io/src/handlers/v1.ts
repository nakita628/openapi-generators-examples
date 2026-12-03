import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      organization: v.optional(v.string()),
      location: v.optional(v.string()),
      online: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      public: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      paginate_limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      paginate_page: v.optional(v.string()),
      paginate_enabled: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      sort_by: v.optional(v.optional(v.string(), 'createdAt')),
      sort_order: v.optional(v.optional(v.picklist(['desc', 'asc']), 'desc')),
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
      include_location: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_evses: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_organization: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.partial(v.object({ chargestation: v.object({}), message: v.string(), ok: v.boolean() })),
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
    v.object({
      id: v.string(),
      include_location: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_evses: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_organization: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      include_evse: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_organization: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      paginate_limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      paginate_page: v.optional(v.string()),
      paginate_enabled: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      sort_by: v.optional(v.optional(v.string(), 'createdAt')),
      sort_order: v.optional(v.optional(v.picklist(['desc', 'asc']), 'desc')),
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
      include_chargestation: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_driver: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_transaction: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_organization: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .input(v.partial(v.object({ reservation: v.string() })))
  .output(v.partial(v.object({ message: v.string(), ok: v.boolean(), result: v.object({}) })))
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
  .input(v.partial(v.object({ id: v.string() })))
  .output(v.partial(v.object({ command: v.object({}), message: v.string(), ok: v.boolean() })))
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
    v.partial(v.object({ chargestation: v.string(), driver: v.string(), transaction: v.string() })),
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
  .input(v.partial(v.object({ chargestation: v.string(), type: v.string() })))
  .output(v.partial(v.object({ message: v.string(), ok: v.boolean(), result: v.object({}) })))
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
  .input(v.partial(v.object({ chargestation: v.string(), connector: v.string() })))
  .output(v.partial(v.object({ command: v.object({}), message: v.string(), ok: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CommandsIdVariables = os
  .route({
    method: 'GET',
    path: '/v1/commands/{id}/variables',
    tags: ['Commands'],
    description: "Get a charge station's config variables",
    successDescription: 'Returns Cs configurations array',
  })
  .input(v.object({ id: v.string() }))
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
    v.object({
      paginate_limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      paginate_page: v.optional(v.string()),
      paginate_enabled: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      sort_by: v.optional(v.optional(v.string(), 'createdAt')),
      sort_order: v.optional(v.optional(v.picklist(['desc', 'asc']), 'desc')),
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
  .input(v.partial(v.object({ key: v.string(), value: v.string() })))
  .output(v.partial(v.object({ message: v.string(), ok: v.boolean(), result: v.object({}) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConfigurationsId = os
  .route({
    method: 'GET',
    path: '/v1/configurations/{id}',
    tags: ['Configurations'],
    description: 'Get one Configuration data',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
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
    v.object({
      paginate_limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      paginate_page: v.optional(v.string()),
      paginate_enabled: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      sort_by: v.optional(v.optional(v.string(), 'createdAt')),
      sort_order: v.optional(v.optional(v.picklist(['desc', 'asc']), 'desc')),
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
      include_evse: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_organization: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_rate: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      id: v.string(),
      include_evse: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_organization: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_rate: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      paginate_limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      paginate_page: v.optional(v.string()),
      paginate_enabled: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      sort_by: v.optional(v.optional(v.string(), 'createdAt')),
      sort_order: v.optional(v.optional(v.picklist(['desc', 'asc']), 'desc')),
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
      include_tokens: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_group: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_organization: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ message: v.string(), ok: v.boolean(), result: v.array(v.any()) })))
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
    v.object({
      id: v.string(),
      include_tokens: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_group: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_organization: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      include_chargestations: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_organization: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      active: v.optional(v.optional(v.boolean(), true)),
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
      coordinates: v.optional(v.partial(v.object({ latitude: v.number(), longitude: v.number() }))),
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
    v.object({
      paginate_limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      paginate_page: v.optional(v.string()),
      paginate_enabled: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      sort_by: v.optional(v.optional(v.string(), 'createdAt')),
      sort_order: v.optional(v.optional(v.picklist(['desc', 'asc']), 'desc')),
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
      include_organization: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      paginate_limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      paginate_page: v.optional(v.string()),
      paginate_enabled: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      sort_by: v.optional(v.optional(v.string(), 'createdAt')),
      sort_order: v.optional(v.optional(v.picklist(['desc', 'asc']), 'desc')),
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
      include_locations: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .input(
    v.object({
      id: v.string(),
      include_locations: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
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
          v.object({ colors: v.partial(v.object({ primary: v.string(), secondary: v.string() })) }),
        ),
      ),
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
    v.object({
      paginate_limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      paginate_page: v.optional(v.string()),
      paginate_enabled: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      sort_by: v.optional(v.optional(v.string(), 'createdAt')),
      sort_order: v.optional(v.optional(v.picklist(['desc', 'asc']), 'desc')),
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
      include_chargestation: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_organization: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      id: v.string(),
      include_chargestation: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_organization: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      id: v.string(),
      connector: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
      driver: v.optional(v.string()),
      endDate: v.optional(v.string()),
      evse: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
    }),
  )
  .output(v.partial(v.object({ message: v.string(), ok: v.boolean(), result: v.object({}) })))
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
    v.object({
      paginate_limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      paginate_page: v.optional(v.string()),
      paginate_enabled: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      sort_by: v.optional(v.optional(v.string(), 'createdAt')),
      sort_order: v.optional(v.optional(v.picklist(['desc', 'asc']), 'desc')),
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
      include_driver: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_organization: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ message: v.string(), ok: v.boolean(), result: v.array(v.any()) })))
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
    v.object({
      active: v.optional(v.boolean(), true),
      channel: v.picklist(['physical', 'slack', 'telegram', 'sms']),
      driver: v.string(),
      physicalId: v.string(),
      type: v.optional(v.string()),
    }),
  )
  .output(v.partial(v.object({ message: v.string(), ok: v.boolean(), result: v.array(v.any()) })))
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
    v.object({
      id: v.string(),
      include_driver: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_organization: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      active: v.optional(v.optional(v.boolean(), true)),
      channel: v.optional(v.picklist(['physical', 'slack', 'telegram', 'sms'])),
      driver: v.optional(v.string()),
      physicalId: v.optional(v.string()),
      type: v.optional(v.string()),
    }),
  )
  .output(v.partial(v.object({ message: v.string(), ok: v.boolean(), result: v.array(v.any()) })))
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
    v.object({
      status: v.optional(v.picklist(['Started', 'Ended'])),
      paginate_limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      paginate_page: v.optional(v.string()),
      paginate_enabled: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      sort_by: v.optional(v.optional(v.string(), 'createdAt')),
      sort_order: v.optional(v.optional(v.picklist(['desc', 'asc']), 'desc')),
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
      include_chargestation: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_evse: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_connector: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_driver: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_token: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_reservation: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_organization: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_rate: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      id: v.string(),
      include_chargestation: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_evse: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_connector: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_driver: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_token: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_reservation: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_organization: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_rate: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      paginate_limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      paginate_page: v.optional(v.string()),
      paginate_enabled: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      sort_by: v.optional(v.optional(v.string(), 'createdAt')),
      sort_order: v.optional(v.optional(v.picklist(['desc', 'asc']), 'desc')),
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
      include_driver: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_token: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_organization: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ message: v.string(), ok: v.boolean(), result: v.array(v.any()) })))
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
    v.object({
      id: v.string(),
      include_driver: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_token: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_organization: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1VehiclesIdCharge = os
  .route({
    method: 'GET',
    path: '/v1/vehicles/{id}/charge',
    tags: ['Vehicles'],
    description: "Get a vehicle's charge",
    successDescription: 'Returns a vehicle object',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1VehiclesIdCharge = os
  .route({
    method: 'POST',
    path: '/v1/vehicles/{id}/charge',
    tags: ['Vehicles'],
    description: 'Change charge',
    successDescription: 'Returns the status of the command',
  })
  .input(v.object({ id: v.string(), action: v.picklist(['START', 'STOP']) }))
  .output(v.partial(v.object({ message: v.string(), ok: v.boolean(), result: v.object({}) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1VehiclesIdLocation = os
  .route({
    method: 'GET',
    path: '/v1/vehicles/{id}/location',
    tags: ['Vehicles'],
    description: "Get a vehicle's location",
    successDescription: 'Returns a vehicle object',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1VehiclesIdOdometer = os
  .route({
    method: 'GET',
    path: '/v1/vehicles/{id}/odometer',
    tags: ['Vehicles'],
    description: "Get a vehicle's odometer",
    successDescription: 'Returns a vehicle object',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
