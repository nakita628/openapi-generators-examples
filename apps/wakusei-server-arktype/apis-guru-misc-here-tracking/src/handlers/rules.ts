import { os } from '@orpc/server'
import { type } from 'arktype'

export const getRulesV4 = os
  .route({
    method: 'GET',
    path: '/rules/v4',
    tags: ['Rules'],
    summary: 'Gets all rules',
    description: 'Gets all rules definitions.',
    successDescription:
      'Response body contains an array of rule objects, `count` indicates the number of returned rules,\nand `pageToken` is the next page token if available.\n\nIf no rules are found, an object with an empty data array is returned.\n',
  })
  .input(
    type({
      'projectId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
        ),
      'pageToken?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(
    type({
      count: type('number.integer >= 0 & number.integer <= 100').describe(
        'Number of items returned in the response',
      ),
      items: type(
        type({
          rule: type(
            type(
              type(
                type(
                  type(
                    type({
                      'description?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                        )
                        .describe('Rule description'),
                      'name?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                        )
                        .describe('Rule name'),
                      threshold: type({
                        durationS: type(
                          'number.integer >= 0 & number.integer <= 2147483647',
                        ).describe('Duration in seconds'),
                        '+': 'reject',
                      }).describe(
                        'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
                      ),
                      type: type("'utilization'").describe('The rule type'),
                      '+': 'reject',
                    }),
                  ).or(
                    type({
                      'description?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                        )
                        .describe('Rule description'),
                      'name?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                        )
                        .describe('Rule name'),
                      threshold: type({
                        durationS: type(
                          'number.integer >= 0 & number.integer <= 2147483647',
                        ).describe('Duration in seconds'),
                        '+': 'reject',
                      }).describe(
                        'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
                      ),
                      type: type("'detention'").describe('The rule type'),
                      '+': 'reject',
                    }),
                  ),
                ).or(
                  type({
                    'description?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                      )
                      .describe('Rule description'),
                    'name?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                      )
                      .describe('Rule name'),
                    threshold: type({
                      durationS: type(
                        'number.integer >= 0 & number.integer <= 2147483647',
                      ).describe('Duration in seconds'),
                      '+': 'reject',
                    }).describe(
                      'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
                    ),
                    type: type("'dwelling'").describe('The rule type'),
                    '+': 'reject',
                  }),
                ),
              ).or(
                type({
                  'description?': type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                    )
                    .describe('Rule description'),
                  geofenceId: type('string.uuid').describe('Geofence ID'),
                  'name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Rule name'),
                  threshold: type({
                    'maxVolume?': type('number.integer >= 0').describe('A maximum volume of stock'),
                    'minVolume?': type('number.integer >= 0').describe('A minimum volume of stock'),
                    '+': 'reject',
                  }),
                  type: type("'stock'").describe('The rule type'),
                  '+': 'reject',
                }),
              ),
            ).or(
              type({
                'description?': type('string')
                  .narrow(
                    (data, ctx) =>
                      [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                  )
                  .describe('Rule description'),
                'name?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe('Rule name'),
                type: type("'online'").describe('The rule type'),
                '+': 'reject',
              }),
            ),
          ).or(
            type({
              'description?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                )
                .describe('Rule description'),
              'name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('Rule name'),
              threshold: type({
                'after?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
                  'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
                ),
                'before?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
                  'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
                ),
                '+': 'reject',
              }),
              type: type("'shipmentSchedule'").describe('The rule type'),
              '+': 'reject',
            }),
          ),
          ruleId: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
        }),
      ).array(),
      limit: type('number.integer >= 1 & number.integer <= 100').describe(
        'Maximum number of items as specified in request',
      ),
      'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRulesV4 = os
  .route({
    method: 'POST',
    path: '/rules/v4',
    tags: ['Rules'],
    summary: 'Creates a rule',
    description:
      'Creates a rule of the specified rule `type` and with the defined `threshold`.\nAfter the rule has been created, it needs to be associated to a device to get activated.\n\nDetention rule\n---\nFor a rule of the `detention` type the threshold is defined as a duration in seconds.\nA `DETENTION_STARTED` event gets triggered when the device has remained\nstationary for longer than the threshold duration.\nA `DETENTION_ENDED` event will be generated when the device starts moving again.\n\nUtilization rule\n---\nFor a rule of the `utilization` type the threshold is defined as a duration in seconds.\nAn `UNUTILIZED` event will\nbe generated when the device has been stationary for longer than the threshold duration, \nand `UTILIZED` event gets triggered when the device starts moving again after having been stationary.\n\nDwelling rule\n---\nFor a rule of the `dwelling` type the threshold is defined as a duration in seconds.\nA `DWELLING_STARTED` event gets triggered when a dwelling time of the device\ninside any device-associated geofence exceeds the threshold duration.\nWhen the device exits the geofence, a `DWELLING_ENDED` event will be generated.\n\nOnline rule\n---\nFor a rule of the `online` type there is no threshold defined.\nA `TRUE_TO_FALSE` event gets triggered when the\ndevice is late for the planned ingestion schedule by more than 5 minutes.\nA `FALSE_TO_TRUE` event is generated when the device starts ingesting again after having been offline.\nThe planned ingestion schedule needs to be configured in the device `desired shadow`\n(the `desired.system.rate.sendMs` property).\n\nStock rule\n---\nFor a rule of the `stock` type the threshold is defined as `minVolume` and/or `maxVolume` values.\nWhen creating a stock rule, also a geofence ID needs to be specified.\nWhen the number of devices inside the specified geofence exceeds `maxVolume`, an `OVERSTOCK`\nevent will be generated. Similarly, when the number of devices inside the specified geofence\ngets below `minVolume`, an `UNDERSTOCK` event will be generated. When the number of\ndevices inside the specified geofence is between `minVolume` and `maxVolume`, a `NORMAL_VOLUME`\nevent will be generated. Note that the stock rule only gets triggered for devices that are associated\nto the specified geofence.\n\nShipment schedule rule\n---\nFor a rule of the `shipmentSchedule` type there are `before` and `after` deviation time thresholds \nfrom the planned shipment ETD/ETA.\nA `SHIPMENT_EARLY` event gets triggered when the shipment is ahead\nof schedule by the number of `before` seconds.\nA `SHIPMENT_DELAYED` event gets triggered when the shipment is behind\nschedule by the number of `after` seconds.\nA `SHIPMENT_ON_TIME` event gets triggered when the shipment is on time.\n\nWhen a rule has been successfully created, the response body will contain the created rule ID.\n',
    successStatus: 201,
    successDescription: 'Created\n\nThe rule was successfully created.\n',
  })
  .input(
    type({
      'projectId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
        ),
    }),
  )
  .output(type({ ruleId: type('string.uuid').describe('Must be a valid UUIDv4.\n') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRulesV4 = os
  .route({
    method: 'DELETE',
    path: '/rules/v4',
    tags: ['Rules'],
    summary: 'Deletes all rules',
    description:
      'Deletes all rules of the project.\n\nNote that one needs to supply an HTTP header `x-confirm` with the value `true` to force the deletion.\nIf the header is not provided, the request will fail.\n',
    successStatus: 204,
    successDescription:
      'Successful (no content)\n\nAll rule definitions were successfully deleted.\n',
  })
  .input(
    type({
      'projectId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRulesV4Health = os
  .route({
    method: 'GET',
    path: '/rules/v4/health',
    tags: ['Rules'],
    summary: 'Gets service health',
    successDescription: 'OK\n\nThe service is performing as expected\n',
  })
  .output(type({ 'message?': type('string').describe('Health status') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRulesV4Version = os
  .route({
    method: 'GET',
    path: '/rules/v4/version',
    tags: ['Rules'],
    summary: 'Gets service version',
    successDescription: 'Success\n',
  })
  .output(
    type('unknown').describe(
      'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRulesV4RuleId = os
  .route({
    method: 'GET',
    path: '/rules/v4/{ruleId}',
    tags: ['Rules'],
    summary: 'Gets a single rule',
    description: 'Gets details of a single rule identified by the `ruleId`.\n',
    successDescription: 'Response body contains a single rule object.\n',
  })
  .input(type({ ruleId: type('string.uuid').describe('Must be a valid UUIDv4.\n') }))
  .output(
    type({
      rule: type(
        type(
          type(
            type(
              type(
                type({
                  'description?': type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                    )
                    .describe('Rule description'),
                  'name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Rule name'),
                  threshold: type({
                    durationS: type('number.integer >= 0 & number.integer <= 2147483647').describe(
                      'Duration in seconds',
                    ),
                    '+': 'reject',
                  }).describe(
                    'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
                  ),
                  type: type("'utilization'").describe('The rule type'),
                  '+': 'reject',
                }),
              ).or(
                type({
                  'description?': type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                    )
                    .describe('Rule description'),
                  'name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Rule name'),
                  threshold: type({
                    durationS: type('number.integer >= 0 & number.integer <= 2147483647').describe(
                      'Duration in seconds',
                    ),
                    '+': 'reject',
                  }).describe(
                    'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
                  ),
                  type: type("'detention'").describe('The rule type'),
                  '+': 'reject',
                }),
              ),
            ).or(
              type({
                'description?': type('string')
                  .narrow(
                    (data, ctx) =>
                      [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                  )
                  .describe('Rule description'),
                'name?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe('Rule name'),
                threshold: type({
                  durationS: type('number.integer >= 0 & number.integer <= 2147483647').describe(
                    'Duration in seconds',
                  ),
                  '+': 'reject',
                }).describe(
                  'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
                ),
                type: type("'dwelling'").describe('The rule type'),
                '+': 'reject',
              }),
            ),
          ).or(
            type({
              'description?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                )
                .describe('Rule description'),
              geofenceId: type('string.uuid').describe('Geofence ID'),
              'name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('Rule name'),
              threshold: type({
                'maxVolume?': type('number.integer >= 0').describe('A maximum volume of stock'),
                'minVolume?': type('number.integer >= 0').describe('A minimum volume of stock'),
                '+': 'reject',
              }),
              type: type("'stock'").describe('The rule type'),
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            'description?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              )
              .describe('Rule description'),
            'name?': type('string')
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Rule name'),
            type: type("'online'").describe('The rule type'),
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('Rule description'),
          'name?': type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Rule name'),
          threshold: type({
            'after?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
              'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
            ),
            'before?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
              'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
            ),
            '+': 'reject',
          }),
          type: type("'shipmentSchedule'").describe('The rule type'),
          '+': 'reject',
        }),
      ),
      ruleId: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRulesV4RuleId = os
  .route({
    method: 'PUT',
    path: '/rules/v4/{ruleId}',
    tags: ['Rules'],
    summary: 'Updates a single rule',
    description:
      'Updates the name, description and threshold of the rule `ruleId`. \nThe rule type cannot be updated.\nIf some of the these properties are not provided in the request body, their values\nwill be set to null.\n\nIf the rule has been updated successfully, the response will contain the updated rule details.\n',
    successDescription: 'Successful\n\nThe rule was updated.\n',
  })
  .input(type({ ruleId: type('string.uuid').describe('Must be a valid UUIDv4.\n') }))
  .output(
    type({
      rule: type(
        type(
          type(
            type(
              type(
                type({
                  'description?': type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                    )
                    .describe('Rule description'),
                  'name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Rule name'),
                  threshold: type({
                    durationS: type('number.integer >= 0 & number.integer <= 2147483647').describe(
                      'Duration in seconds',
                    ),
                    '+': 'reject',
                  }).describe(
                    'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
                  ),
                  type: type("'utilization'").describe('The rule type'),
                  '+': 'reject',
                }),
              ).or(
                type({
                  'description?': type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                    )
                    .describe('Rule description'),
                  'name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Rule name'),
                  threshold: type({
                    durationS: type('number.integer >= 0 & number.integer <= 2147483647').describe(
                      'Duration in seconds',
                    ),
                    '+': 'reject',
                  }).describe(
                    'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
                  ),
                  type: type("'detention'").describe('The rule type'),
                  '+': 'reject',
                }),
              ),
            ).or(
              type({
                'description?': type('string')
                  .narrow(
                    (data, ctx) =>
                      [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                  )
                  .describe('Rule description'),
                'name?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe('Rule name'),
                threshold: type({
                  durationS: type('number.integer >= 0 & number.integer <= 2147483647').describe(
                    'Duration in seconds',
                  ),
                  '+': 'reject',
                }).describe(
                  'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
                ),
                type: type("'dwelling'").describe('The rule type'),
                '+': 'reject',
              }),
            ),
          ).or(
            type({
              'description?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                )
                .describe('Rule description'),
              geofenceId: type('string.uuid').describe('Geofence ID'),
              'name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('Rule name'),
              threshold: type({
                'maxVolume?': type('number.integer >= 0').describe('A maximum volume of stock'),
                'minVolume?': type('number.integer >= 0').describe('A minimum volume of stock'),
                '+': 'reject',
              }),
              type: type("'stock'").describe('The rule type'),
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            'description?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              )
              .describe('Rule description'),
            'name?': type('string')
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Rule name'),
            type: type("'online'").describe('The rule type'),
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('Rule description'),
          'name?': type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Rule name'),
          threshold: type({
            'after?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
              'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
            ),
            'before?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
              'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
            ),
            '+': 'reject',
          }),
          type: type("'shipmentSchedule'").describe('The rule type'),
          '+': 'reject',
        }),
      ),
      ruleId: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRulesV4RuleId = os
  .route({
    method: 'DELETE',
    path: '/rules/v4/{ruleId}',
    tags: ['Rules'],
    summary: 'Deletes a rule',
    description: 'Deletes a rule identified by the `ruleId`.\n',
    successStatus: 204,
    successDescription: 'Successful (no content)',
  })
  .input(type({ ruleId: type('string.uuid').describe('Must be a valid UUIDv4.\n') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
