import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { Schema1Schema } from './components'

export const contract = {
  getV1Chargestations: oc
    .route({
      method: 'GET',
      path: '/v1/chargestations',
      tags: ['Charge Stations'],
      description: 'List all Chargestations',
      successDescription: 'An array of chargestation objects',
    })
    .input(
      type({
        'organization?': type('string'),
        'location?': type('string'),
        'online?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'public?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'paginate_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'paginate_page?': type('string'),
        'paginate_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': type('string'),
        'sort_order?': type("'desc' | 'asc'"),
        'createdAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'include_location?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_evses?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  postV1Chargestations: oc
    .route({
      method: 'POST',
      path: '/v1/chargestations',
      tags: ['Charge Stations'],
      description: 'Create a new charge station',
      successStatus: 201,
      successDescription: 'Returns the newly created chargestion object',
    })
    .input(Schema1Schema)
    .output(type({ 'chargestation?': type({}), 'message?': 'string', 'ok?': 'boolean' })),
  getV1ChargestationsId: oc
    .route({
      method: 'GET',
      path: '/v1/chargestations/{id}',
      tags: ['Charge Stations'],
      description: "Get a single charge station's data",
      successDescription: 'Returns a chargestion object',
    })
    .input(
      type({
        id: type('string'),
        'include_location?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_evses?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  deleteV1ChargestationsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/chargestations/{id}',
      tags: ['Charge Stations'],
      description: 'Use to delete a charge station',
      successDescription: 'Returns the deleted chargestion object',
    })
    .input(type({ id: type('string') })),
  patchV1ChargestationsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/chargestations/{id}',
      tags: ['Charge Stations'],
      description: "Update a charge station's data",
      successDescription: 'Returns the updated chargestion object',
    })
    .input(
      type({
        id: type('string'),
        'location?': type('string'),
        'manufacturer?': type('string'),
        'model?': type('string'),
        'protocol?': type('string'),
        'public?': type('boolean'),
      }),
    )
    .output(type({ 'message?': 'string', 'ok?': 'boolean', 'result?': type({}) })),
  getV1ChargestationsIdConnectors: oc
    .route({
      method: 'GET',
      path: '/v1/chargestations/{id}/connectors',
      tags: ['Charge Stations'],
      description: 'List connectors for a chargestation',
      successDescription: 'Returns an array of connector objects',
    })
    .input(
      type({
        id: type('string'),
        'include_evse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  getV1Commands: oc
    .route({
      method: 'GET',
      path: '/v1/commands',
      tags: ['Commands'],
      description: 'Get Commands data',
      successDescription: 'Success',
    })
    .input(
      type({
        'paginate_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'paginate_page?': type('string'),
        'paginate_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': type('string'),
        'sort_order?': type("'desc' | 'asc'"),
        'createdAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'include_chargestation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_driver?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_transaction?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  postV1CommandsCancelreservation: oc
    .route({
      method: 'POST',
      path: '/v1/commands/cancelreservation',
      tags: ['Commands'],
      description:
        'Use to request a delete an existing reservation. The request will wait for the charge station to process the command. It will timeout after 60 seconds.',
      successStatus: 201,
      successDescription: 'A successful response',
    })
    .input(type({ 'reservation?': 'string' }))
    .output(type({ 'message?': 'string', 'ok?': 'boolean', 'result?': type({}) })),
  postV1CommandsChargingschedule: oc
    .route({
      method: 'POST',
      path: '/v1/commands/chargingschedule',
      tags: ['Smart Charging'],
      description: 'Set one of charging power or current of a specific chargestation connector',
      successStatus: 201,
      successDescription: 'A successful response',
    })
    .input(
      type({
        'connector?': 'string',
        'schedule?': type(
          type({
            'endDate?': 'string',
            'limit?': 'number',
            'startDate?': 'string',
            'unit?': 'string',
          }),
        ).array(),
      }),
    )
    .output(type({ 'command?': type({}), 'message?': 'string', 'ok?': 'boolean' })),
  deleteV1CommandsChargingschedule: oc
    .route({
      method: 'DELETE',
      path: '/v1/commands/chargingschedule',
      tags: ['Smart Charging'],
      description: 'Delete a smart charging schedule',
      successStatus: 201,
      successDescription: 'A successful response',
    })
    .input(type({ 'id?': 'string' }))
    .output(type({ 'command?': type({}), 'message?': 'string', 'ok?': 'boolean' })),
  postV1CommandsRemotestart: oc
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
      type({
        'chargestation?': 'string',
        'connector?': 'string',
        'driver?': 'string',
        'token?': 'string',
      }),
    )
    .output(type({ 'command?': type({}), 'message?': 'string', 'ok?': 'boolean' })),
  postV1CommandsRemotestop: oc
    .route({
      method: 'POST',
      path: '/v1/commands/remotestop',
      tags: ['Commands'],
      description:
        'Use to request a remote stop command. The request will wait for the charge station to process the command. It will timeout after 60 seconds.',
      successStatus: 201,
      successDescription: 'A successful response',
    })
    .input(type({ 'chargestation?': 'string', 'driver?': 'string', 'transaction?': 'string' })),
  postV1CommandsReserve: oc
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
      type({
        'chargestation?': 'string',
        'connector?': 'string',
        'driver?': 'string',
        'endDate?': 'string',
        'token?': 'string',
      }),
    )
    .output(type({ 'command?': type({}), 'message?': 'string', 'ok?': 'boolean' })),
  postV1CommandsReset: oc
    .route({
      method: 'POST',
      path: '/v1/commands/reset',
      tags: ['Commands'],
      description:
        'Use to request a reset command. The request will wait for the charge station to process the command. It will timeout after 60 seconds.',
      successStatus: 201,
      successDescription: 'A successful response',
    })
    .input(type({ 'chargestation?': 'string', 'type?': 'string' }))
    .output(type({ 'message?': 'string', 'ok?': 'boolean', 'result?': type({}) })),
  postV1CommandsUnlockconnector: oc
    .route({
      method: 'POST',
      path: '/v1/commands/unlockconnector',
      tags: ['Commands'],
      description:
        'Use to request an unlock command for a connector. The request will wait for the charge station to process the command. It will timeout after 60 seconds.',
      successStatus: 201,
      successDescription: 'A successful response',
    })
    .input(type({ 'chargestation?': 'string', 'connector?': 'string' }))
    .output(type({ 'command?': type({}), 'message?': 'string', 'ok?': 'boolean' })),
  getV1CommandsIdVariables: oc
    .route({
      method: 'GET',
      path: '/v1/commands/{id}/variables',
      tags: ['Commands'],
      description: "Get a charge station's config variables",
      successDescription: 'Returns Cs configurations array',
    })
    .input(type({ id: type('string') })),
  patchV1CommandsIdVariables: oc
    .route({
      method: 'PATCH',
      path: '/v1/commands/{id}/variables',
      tags: ['Commands'],
      description: 'Update config variables for a chargestation',
      successStatus: 201,
      successDescription: 'A successful response',
    })
    .input(
      type({
        id: type('string'),
        'value?': type('string'),
        'variable?': type(
          "'MeterValueSampleInterval' | 'HeartbeatInterval' | 'ConnectionTimeOut' | 'WebSocketPingInterval' | 'TransactionMessageRetryInterval' | 'TransactionMessageAttempts'",
        ),
      }),
    )
    .output(type({ 'message?': 'string', 'ok?': 'boolean', 'result?': type({}) })),
  getV1Configurations: oc
    .route({
      method: 'GET',
      path: '/v1/configurations',
      tags: ['Configurations'],
      description: 'Get Configurations data',
      successDescription: 'Success',
    })
    .input(
      type({
        'paginate_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'paginate_page?': type('string'),
        'paginate_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': type('string'),
        'sort_order?': type("'desc' | 'asc'"),
        'createdAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
  postV1Configurations: oc
    .route({
      method: 'POST',
      path: '/v1/configurations',
      tags: ['Configurations'],
      description: 'Create connector with parameters',
      successStatus: 201,
      successDescription: 'A successful response',
    })
    .input(type({ 'key?': 'string', 'value?': 'string' }))
    .output(type({ 'message?': 'string', 'ok?': 'boolean', 'result?': type({}) })),
  getV1ConfigurationsId: oc
    .route({
      method: 'GET',
      path: '/v1/configurations/{id}',
      tags: ['Configurations'],
      description: 'Get one Configuration data',
      successDescription: 'Success',
    })
    .input(type({ id: type('string') })),
  getV1Connectors: oc
    .route({
      method: 'GET',
      path: '/v1/connectors',
      tags: ['Connectors'],
      description: 'List connectors',
      successDescription: 'Returns an array of connector objects',
    })
    .input(
      type({
        'paginate_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'paginate_page?': type('string'),
        'paginate_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': type('string'),
        'sort_order?': type("'desc' | 'asc'"),
        'createdAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'include_evse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_rate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  postV1Connectors: oc
    .route({
      method: 'POST',
      path: '/v1/connectors',
      tags: ['Connectors'],
      description: 'Create a new connector',
      successDescription: 'Returns the new connector object',
    })
    .input(
      type({
        'chargestation?': 'string',
        'format?': 'string',
        'power?': 'number.integer',
        'power_type?': 'string',
        'rate?': 'string',
        'type?': 'string',
      }),
    )
    .output(type({ 'message?': 'string', 'ok?': 'boolean', 'result?': type({}) })),
  getV1ConnectorsId: oc
    .route({
      method: 'GET',
      path: '/v1/connectors/{id}',
      tags: ['Connectors'],
      description: 'Get a connector',
      successDescription: 'Returns a connector object',
    })
    .input(
      type({
        id: type('string'),
        'include_evse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_rate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  deleteV1ConnectorsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/connectors/{id}',
      tags: ['Connectors'],
      description: 'Delete a connector',
      successDescription: 'Returns the deleted connector object',
    })
    .input(type({ id: type('string') })),
  patchV1ConnectorsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/connectors/{id}',
      tags: ['Connectors'],
      description: "Update a connector's data",
      successStatus: 201,
      successDescription: 'Returns the updated connector object',
    })
    .input(
      type({
        id: type('string'),
        'chargestation?': type('string'),
        'format?': type('string'),
        'power?': type('number.integer'),
        'power_type?': type('string'),
        'rate?': type('string'),
        'type?': type('string'),
      }),
    )
    .output(type({ 'message?': 'string', 'ok?': 'boolean', 'result?': type({}) })),
  getV1Drivers: oc
    .route({
      method: 'GET',
      path: '/v1/drivers',
      tags: ['Drivers'],
      description: 'List all drivers',
      successDescription: 'Returns a list of driver objects',
    })
    .input(
      type({
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'paginate_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'paginate_page?': type('string'),
        'paginate_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': type('string'),
        'sort_order?': type("'desc' | 'asc'"),
        'createdAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'include_tokens?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_group?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type({ 'message?': 'string', 'ok?': 'boolean', 'result?': 'unknown[]' })),
  postV1Drivers: oc
    .route({
      method: 'POST',
      path: '/v1/drivers',
      tags: ['Drivers'],
      description: 'Create a new driver',
      successDescription: 'Returns the newly created driver object',
    })
    .input(
      type({
        'active?': 'boolean',
        'address?': type({
          'city?': 'string',
          'country?': 'string',
          'postalCode?': 'string',
          'streetAndNumber?': 'string',
        }),
        'email?': 'string',
        firstname: 'string',
        lastname: 'string',
        'phone?': type({ 'home?': 'string', 'mobile?': 'string', 'work?': 'string' }),
        source: "'physical' | 'slack' | 'telegram' | 'sms'",
      }),
    )
    .output(type({ 'message?': 'string', 'ok?': 'boolean', 'result?': type({}) })),
  getV1DriversId: oc
    .route({
      method: 'GET',
      path: '/v1/drivers/{id}',
      tags: ['Drivers'],
      description: "Get a driver's data",
      successDescription: 'Returns a driver object',
    })
    .input(
      type({
        id: type('string'),
        'include_tokens?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_group?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  deleteV1DriversId: oc
    .route({
      method: 'DELETE',
      path: '/v1/drivers/{id}',
      tags: ['Drivers'],
      description: 'Delete a driver',
      successDescription: 'Returns the deleted driver object',
    })
    .input(type({ id: type('string') })),
  patchV1DriversId: oc
    .route({
      method: 'PATCH',
      path: '/v1/drivers/{id}',
      tags: ['Drivers'],
      description: "Update a driver's data",
      successDescription: 'Returns the updated driver object',
    })
    .input(
      type({
        id: type('string'),
        'active?': type('boolean'),
        'address?': type({
          'city?': 'string',
          'country?': 'string',
          'postalCode?': 'string',
          'streetAndNumber?': 'string',
        }),
        'email?': type('string'),
        'firstname?': type('string'),
        'lastname?': type('string'),
        'phone?': type({ 'home?': 'string', 'mobile?': 'string', 'work?': 'string' }),
        'source?': type('string'),
        'tokens?': type('unknown[]'),
      }),
    )
    .output(type({ 'message?': 'string', 'ok?': 'boolean', 'result?': 'unknown[]' })),
  getV1LocationId: oc
    .route({
      method: 'GET',
      path: '/v1/location/{id}',
      tags: ['Locations'],
      description: "Get a location's data",
      successDescription: 'Returns a location object',
    })
    .input(
      type({
        id: type('string'),
        'include_chargestations?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  deleteV1LocationId: oc
    .route({
      method: 'DELETE',
      path: '/v1/location/{id}',
      tags: ['Locations'],
      description: 'Delete a location',
      successDescription: 'Returns the deleted location object',
    })
    .input(type({ id: type('string') })),
  patchV1LocationId: oc
    .route({
      method: 'PATCH',
      path: '/v1/location/{id}',
      tags: ['Locations'],
      description: "Update a location's data",
      successDescription: 'Returns the updated location object',
    })
    .input(
      type({
        id: type('string'),
        'active?': type('boolean'),
        'address?': type({
          'city?': 'string',
          'country?': 'string',
          'postalCode?': 'string',
          'state?': 'string',
          'streetAndNumber?': 'string',
        }),
        'chargestations?': type('unknown[]'),
        'coordinates?': type({ 'latitude?': 'number', 'longitude?': 'number' }),
        'openingHours?': type({
          '0?': type(type({ 'endTime?': 'string', 'startTime?': 'string' })).array(),
          '1?': type(type({ 'endTime?': 'string', 'startTime?': 'string' })).array(),
          '2?': type(type({ 'endTime?': 'string', 'startTime?': 'string' })).array(),
          '3?': type(type({ 'endTime?': 'string', 'startTime?': 'string' })).array(),
          '4?': type(type({ 'endTime?': 'string', 'startTime?': 'string' })).array(),
          '5?': type(type({ 'endTime?': 'string', 'startTime?': 'string' })).array(),
          '6?': type(type({ 'endTime?': 'string', 'startTime?': 'string' })).array(),
        }),
        'operatorName?': type('string'),
        'timezone?': type('string'),
      }),
    )
    .output(type({ 'message?': 'string', 'ok?': 'boolean', 'result?': 'unknown[]' })),
  getV1Locations: oc
    .route({
      method: 'GET',
      path: '/v1/locations',
      tags: ['Locations'],
      description: 'Get Locations data',
      successDescription: 'Success',
    })
    .input(
      type({
        'paginate_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'paginate_page?': type('string'),
        'paginate_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': type('string'),
        'sort_order?': type("'desc' | 'asc'"),
        'createdAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  postV1Locations: oc
    .route({
      method: 'POST',
      path: '/v1/locations',
      tags: ['Locations'],
      description: 'Create a new location',
      successDescription: 'Returns the newly created location object',
    })
    .input(
      type({
        'active?': 'boolean',
        address: type({
          'city?': 'string',
          'country?': 'string',
          'postalCode?': 'string',
          'streetAndNumber?': 'string',
        }),
        'chargestations?': 'unknown[]',
        coordinates: type({ 'latitude?': 'number', 'longitude?': 'number' }),
        operatorName: 'string',
      }),
    )
    .output(type({ 'message?': 'string', 'ok?': 'boolean', 'result?': type({}) })),
  getV1Organizations: oc
    .route({
      method: 'GET',
      path: '/v1/organizations',
      tags: ['Organizations'],
      description: 'Get an array of all Organizations',
      successDescription: 'Returns an array of Organization Objects',
    })
    .input(
      type({
        'paginate_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'paginate_page?': type('string'),
        'paginate_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': type('string'),
        'sort_order?': type("'desc' | 'asc'"),
        'createdAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'include_locations?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getV1OrganizationsId: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{id}',
      tags: ['Organizations'],
      description: "Get one organization's data by id",
      successDescription: 'Returns an Organization Object',
    })
    .input(
      type({
        id: type('string'),
        'include_locations?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  patchV1OrganizationsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/organizations/{id}',
      tags: ['Organizations'],
      description: "Update an organization's data",
      successStatus: 201,
      successDescription: 'Returns the modified Organization Object',
    })
    .input(
      type({
        id: type('string'),
        'active?': type('boolean'),
        'address?': type({
          'city?': 'string',
          'country?': 'string',
          'postalCode?': 'string',
          'streetAndNumber?': 'string',
        }),
        'channels?': type({ 'slack?': type({}), 'telegram?': type({}) }),
        'configurations?': type({
          'basicAuthEnabled?': 'boolean',
          'basicAuthPassword?': 'boolean',
        }),
        'links?': type({
          'about?': 'string',
          'contact?': 'string',
          'privacy?': 'string',
          'support?': 'string',
        }),
        'locations?': type('unknown[]'),
        'logo?': type('string'),
        'name?': type('string'),
        'otp?': type('string'),
        'stripe_connected_account_id?': type('string'),
        'stripe_country?': type('string'),
        'stripe_currency?': type('string'),
        'stripe_reserve_amount?': type('number.integer'),
        'support?': type({
          'business_hours?': 'string',
          'chat?': type({ 'type?': 'string', 'value?': 'string' }),
          'contact_number?': 'string',
          'email?': 'string',
        }),
        'supportChat?': type({ 'id?': 'string', 'name?': 'string' }),
        'theme?': type({ 'colors?': type({ 'primary?': 'string', 'secondary?': 'string' }) }),
      }),
    ),
  getV1Realtime: oc.route({
    method: 'GET',
    path: '/v1/realtime',
    tags: ['Realtime'],
    description: 'Use to request a Websockets handshake',
  }),
  getV1Reservations: oc
    .route({
      method: 'GET',
      path: '/v1/reservations',
      tags: ['Reservations'],
      description: 'Get Reservations data',
      successDescription: 'Success',
    })
    .input(
      type({
        'paginate_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'paginate_page?': type('string'),
        'paginate_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': type('string'),
        'sort_order?': type("'desc' | 'asc'"),
        'createdAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'include_chargestation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  getV1ReservationsId: oc
    .route({
      method: 'GET',
      path: '/v1/reservations/{id}',
      tags: ['Reservations'],
      description: 'Get one reservation data',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string'),
        'include_chargestation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  patchV1ReservationsId: oc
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
      type({
        id: type('string'),
        'connector?': type('number.integer >= 1'),
        'driver?': type('string'),
        'endDate?': type('string'),
        'evse?': type('number.integer >= 1'),
      }),
    )
    .output(type({ 'message?': 'string', 'ok?': 'boolean', 'result?': type({}) })),
  getV1Tokens: oc
    .route({
      method: 'GET',
      path: '/v1/tokens',
      tags: ['Tokens'],
      description: 'List tokens',
      successDescription: 'Returns an array of token objects',
    })
    .input(
      type({
        'paginate_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'paginate_page?': type('string'),
        'paginate_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': type('string'),
        'sort_order?': type("'desc' | 'asc'"),
        'createdAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'include_driver?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type({ 'message?': 'string', 'ok?': 'boolean', 'result?': 'unknown[]' })),
  postV1Tokens: oc
    .route({
      method: 'POST',
      path: '/v1/tokens',
      tags: ['Tokens'],
      description: 'Create a new token',
      successStatus: 201,
      successDescription: 'Returns a newly created token object',
    })
    .input(
      type({
        active: 'boolean',
        channel: "'physical' | 'slack' | 'telegram' | 'sms'",
        driver: 'string',
        physicalId: 'string',
        'type?': 'string',
      }),
    )
    .output(type({ 'message?': 'string', 'ok?': 'boolean', 'result?': 'unknown[]' })),
  getV1TokensId: oc
    .route({
      method: 'GET',
      path: '/v1/tokens/{id}',
      tags: ['Tokens'],
      description: "Get a single token's data",
      successDescription: 'Returns a token object',
    })
    .input(
      type({
        id: type('string'),
        'include_driver?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  deleteV1TokensId: oc
    .route({
      method: 'DELETE',
      path: '/v1/tokens/{id}',
      tags: ['Tokens'],
      description: 'Use to delete a token',
      successDescription: 'Returns the deleted token object',
    })
    .input(type({ id: type('string') })),
  patchV1TokensId: oc
    .route({
      method: 'PATCH',
      path: '/v1/tokens/{id}',
      tags: ['Tokens'],
      description: 'Update a token',
      successStatus: 201,
      successDescription: 'Returns the updated token',
    })
    .input(
      type({
        id: type('string'),
        'active?': type('boolean'),
        'channel?': type("'physical' | 'slack' | 'telegram' | 'sms'"),
        'driver?': type('string'),
        'physicalId?': type('string'),
        'type?': type('string'),
      }),
    )
    .output(type({ 'message?': 'string', 'ok?': 'boolean', 'result?': 'unknown[]' })),
  getV1Transactions: oc
    .route({
      method: 'GET',
      path: '/v1/transactions',
      tags: ['Transactions'],
      description: 'Get a list of transactions',
      successDescription: 'Returns an array of transaction objects',
    })
    .input(
      type({
        'status?': type("'Started' | 'Ended'"),
        'paginate_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'paginate_page?': type('string'),
        'paginate_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': type('string'),
        'sort_order?': type("'desc' | 'asc'"),
        'createdAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'include_chargestation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_evse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_connector?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_driver?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_token?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_reservation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_rate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'hasNext?': 'boolean',
        'hasPrevious?': 'boolean',
        'message?': 'string',
        'ok?': 'boolean',
        'result?': 'unknown[]',
      }),
    ),
  getV1TransactionsId: oc
    .route({
      method: 'GET',
      path: '/v1/transactions/{id}',
      tags: ['Transactions'],
      description: 'Get a specific transaction',
      successDescription: 'Returns a transaction object',
    })
    .input(
      type({
        id: type('string'),
        'include_chargestation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_evse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_connector?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_driver?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_token?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_reservation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_rate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getV1TransactionsIdCost: oc
    .route({
      method: 'GET',
      path: '/v1/transactions/{id}/cost',
      tags: ['Transactions'],
      description: "Get a specific transaction's cost",
      successDescription: "Returns a transaction's cost object",
    })
    .input(type({ id: type('string') })),
  getV1Vehicles: oc
    .route({
      method: 'GET',
      path: '/v1/vehicles',
      tags: ['Vehicles'],
      description: 'List all vehicles',
      successDescription: 'Returns a list of vehicle objects',
    })
    .input(
      type({
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'paginate_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'paginate_page?': type('string'),
        'paginate_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': type('string'),
        'sort_order?': type("'desc' | 'asc'"),
        'createdAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'include_driver?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_token?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type({ 'message?': 'string', 'ok?': 'boolean', 'result?': 'unknown[]' })),
  getV1VehiclesId: oc
    .route({
      method: 'GET',
      path: '/v1/vehicles/{id}',
      tags: ['Vehicles'],
      description: "Get a vehicle's data",
      successDescription: 'Returns a vehicle object',
    })
    .input(
      type({
        id: type('string'),
        'include_driver?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_token?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  getV1VehiclesIdBattery: oc
    .route({
      method: 'GET',
      path: '/v1/vehicles/{id}/battery',
      tags: ['Vehicles'],
      description: "Get a vehicle's battery",
      successDescription: 'Returns a vehicle object',
    })
    .input(type({ id: type('string') })),
  getV1VehiclesIdCharge: oc
    .route({
      method: 'GET',
      path: '/v1/vehicles/{id}/charge',
      tags: ['Vehicles'],
      description: "Get a vehicle's charge",
      successDescription: 'Returns a vehicle object',
    })
    .input(type({ id: type('string') })),
  postV1VehiclesIdCharge: oc
    .route({
      method: 'POST',
      path: '/v1/vehicles/{id}/charge',
      tags: ['Vehicles'],
      description: 'Change charge',
      successDescription: 'Returns the status of the command',
    })
    .input(type({ id: type('string'), action: type("'START' | 'STOP'") }))
    .output(type({ 'message?': 'string', 'ok?': 'boolean', 'result?': type({}) })),
  getV1VehiclesIdLocation: oc
    .route({
      method: 'GET',
      path: '/v1/vehicles/{id}/location',
      tags: ['Vehicles'],
      description: "Get a vehicle's location",
      successDescription: 'Returns a vehicle object',
    })
    .input(type({ id: type('string') })),
  getV1VehiclesIdOdometer: oc
    .route({
      method: 'GET',
      path: '/v1/vehicles/{id}/odometer',
      tags: ['Vehicles'],
      description: "Get a vehicle's odometer",
      successDescription: 'Returns a vehicle object',
    })
    .input(type({ id: type('string') })),
}
