import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getChargers: oc
    .route({
      method: 'GET',
      path: '/chargers',
      tags: ['Chargers'],
      summary: 'List Chargers',
      successDescription: 'Successful',
    })
    .input(
      type({
        'field[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'chargeState' | 'location'").array(),
        ),
      }),
    )
    .output(type(Paths1chargers1ChargerIdGetResponses200ContentApplication1jsonSchema).array()),
  getChargersChargerId: oc
    .route({
      method: 'GET',
      path: '/chargers/{chargerId}',
      tags: ['Chargers'],
      summary: 'Get Charger',
      successDescription: 'Successful',
    })
    .input(
      type({
        chargerId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(
      type({
        'chargeState?': type({
          'chargeRate?': type('number >= 0').describe(
            'The current charge rate in kW.\n\nThis property is only available when the charger is actively charging a vehicle, and is `null` any other time.',
          ),
          'isCharging?': type('boolean').describe('Current charging status'),
          'isPluggedIn?': type('boolean').describe(
            'Indicates whether the charger has a vehicle plugged into it (regardless of whether that vehicle is actually charging)',
          ),
        }),
        'id?': type('string').describe('Charger ID'),
        'information?': type({
          'brand?': type('string').describe('Charger brand'),
          'id?': type('string').describe('Charger ID'),
          'model?': type('string').describe('Charger model'),
          'year?': type('number.integer').describe('Charger production year'),
        }).describe('Descriptive information about the Charger'),
        'isReachable?': type('boolean').describe('Is the charger currently reachable?'),
        'lastSeen?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The last time the charger was successfully communicated with'),
      }),
    ),
  postChargersChargerIdCharging: oc
    .route({
      method: 'POST',
      path: '/chargers/{chargerId}/charging',
      tags: ['Chargers'],
      summary: 'Control Charging',
      description: 'Instruct the charger to start or stop charging',
      successStatus: 204,
    })
    .input(
      type({
        chargerId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        action: type("'START' | 'STOP'").describe('Charging action to perform'),
      }),
    ),
  getChargingLocations: oc
    .route({
      method: 'GET',
      path: '/charging-locations',
      tags: ['Charging Locations'],
      summary: 'List Charging Locations',
      description: 'Returns a list of Charging Locations registered to the User',
      successDescription: 'Successful',
    })
    .output(type(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema).array()),
  postChargingLocations: oc
    .route({
      method: 'POST',
      path: '/charging-locations',
      tags: ['Charging Locations'],
      summary: 'Create Charging Location',
      successStatus: 201,
    })
    .input(
      type({
        id: type('string.uuid').describe('Charging Location ID'),
        'latitude?': type('number').describe('Latitude in degrees'),
        'longitude?': type('number').describe('Longitude in degrees'),
        'name?': type('string').describe('User-supplied name for the Charging Location'),
      }),
    )
    .output(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema),
  getChargingLocationsChargingLocationId: oc
    .route({
      method: 'GET',
      path: '/charging-locations/{chargingLocationId}',
      tags: ['Charging Locations'],
      summary: 'Get Charging Location',
      successDescription: 'Successful',
    })
    .input(type({ chargingLocationId: type('string') }))
    .output(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema),
  putChargingLocationsChargingLocationId: oc
    .route({
      method: 'PUT',
      path: '/charging-locations/{chargingLocationId}',
      tags: ['Charging Locations'],
      summary: 'Update Charging Location',
      description: 'Updates a charging location with new configuration',
      successDescription: 'Successful',
    })
    .input(type({ chargingLocationId: type('string') }))
    .output(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema),
  deleteChargingLocationsChargingLocationId: oc
    .route({
      method: 'DELETE',
      path: '/charging-locations/{chargingLocationId}',
      tags: ['Charging Locations'],
      summary: 'Delete Charging Location',
      description: 'Delete a Charging Location',
      successStatus: 204,
    })
    .input(type({ chargingLocationId: type('string') })),
  getHealthReady: oc.route({
    method: 'GET',
    path: '/health/ready',
    tags: ['Service Health'],
    summary: 'Check Service Readiness',
    description:
      'Gets the combined health status of the service and all functionalities and dependencies.',
    successStatus: 204,
    successDescription: 'All functionalities are operating nominally',
  }),
  getHealthVendors: oc
    .route({
      method: 'GET',
      path: '/health/vendors',
      tags: ['Service Health'],
      summary: 'Check Available Vendors',
      description: 'List the supported vendors and their current status.',
      successDescription: 'Successful',
    })
    .output(
      type(
        type({
          'displayName?': type('string').describe('Displayable name of the Vendor'),
          'status?': type("'READY' | 'ELEVATED_ERROR_RATE' | 'OUTAGE'").describe(
            'Ready-state of the Vendor',
          ),
          'vendor?': Paths1me1vendors1VendorDeleteParameters0Schema,
        }).describe('Vendor status and metadata'),
      ).array(),
    ),
  getMe: oc
    .route({
      method: 'GET',
      path: '/me',
      tags: ['Me'],
      summary: 'Get My User',
      description:
        'Returns metadata about the authenticated User, including a list of vendors for which the user has provided credentials.',
      successDescription: 'Successful',
    })
    .output(
      type({
        'id?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'linkedVendors?': type(
          type({
            'isValid?': type('boolean').describe(
              'Whether the provided credentials are currently valid. A `false` value here indicates that a credential has become invalidated, and [Link User](#operation/postUsersUseridLink) should be used to get new credentials from this user.',
            ),
            'vendor?': Paths1me1vendors1VendorDeleteParameters0Schema,
          }),
        ).array(),
      }),
    ),
  deleteMeVendorsVendor: oc
    .route({
      method: 'DELETE',
      path: '/me/vendors/{vendor}',
      tags: ['Me'],
      summary: 'Disconnect Vendor',
      description:
        "Disconnect a single Vendor from the User's account.\n\nAll stored data about their Vendor account will be deleted, and any vehicles that were provided by that Vendor will disappear from the system.",
      successStatus: 204,
    })
    .input(
      type({
        vendor: type(
          "'TESLA' | 'BMW' | 'AUDI' | 'VOLKSWAGEN' | 'HYUNDAI' | 'PEUGEOT' | 'NISSAN'",
        ).describe('Vendor ID'),
      }),
    ),
  getStatisticsCharging: oc
    .route({
      method: 'GET',
      path: '/statistics/charging',
      tags: ['Statistics'],
      summary: 'Get User Charging Statistics',
      description:
        'Returns a normalized timeseries of statistics about power consumption and price for the User.',
      successDescription: 'Successful',
    })
    .input(
      type({
        'resolution?': type("'HOUR' | 'DAY' | 'WEEK' | 'MONTH' | 'YEAR'"),
        startDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'vehicleId?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'chargingLocationId?': type('string'),
      }),
    )
    .output(
      type(
        type({
          costSum: type('number').describe('Total cost in <CURRENCY>'),
          date: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The start date of this sample within the timeseries'),
          kw: type({ max: 'number', mean: 'number', min: 'number' }).describe(
            'Aggregate statistics for charge rate in kW',
          ),
          kwhSum: type('number').describe('Total power consumption in kWh'),
          price: type({ max: 'number', mean: 'number', min: 'number' }).describe(
            'Aggregate statistics for power price (<CURRENCY> per kWh)',
          ),
        }),
      ).array(),
    ),
  deleteUsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/users/{userId}',
      tags: ['User Management'],
      summary: 'Unlink User',
      description:
        'Deletes a User and all of their data permanently, and invalidates any associated sessions, authorization codes, and access/refresh tokens',
      successStatus: 204,
    })
    .input(
      type({
        userId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
  deleteUsersUserIdAuthorization: oc
    .route({
      method: 'DELETE',
      path: '/users/{userId}/authorization',
      tags: ['User Management'],
      summary: 'Deauthorize User',
      description:
        "Deletes the User's stored vendor authorizations and credentials, invalidates any associated sessions, authorization codes, and access/refresh tokens.\n\nAll other User data is retained, and if the User is sent through the Link User flow in the future their account will be just as they left it.\n\nNo webhook events will be generated for a deauthorized user.",
      successStatus: 204,
    })
    .input(
      type({
        userId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
  postUsersUserIdLink: oc
    .route({
      method: 'POST',
      path: '/users/{userId}/link',
      tags: ['User Management'],
      summary: 'Link User',
      description:
        'Creates an Enode Link session attached to the provided User ID. If this User does not exist, it will be created. The returned `linkState` gives the user short-lived access to Enode Link.',
      successDescription: 'Successful',
    })
    .input(
      type({
        userId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'forceLanguage?': type('string').describe(
          "BCP47 language code - Force the Link UI to prefer the specified language. If omitted, the UI will default to the user's browser default language.",
        ),
        'linkMultiple?': type('boolean').describe(
          'Allow multiple car vendors to be linked during a single Link session. Automatically disabled if `vendor` is set.',
        ),
        'userImage?': type('string').describe(
          'Full URL to an image that the user would recognize as being their own. This URL is only stored for the duration of the Link session, and is displayed to the user to reduce the effectiveness of phishing attacks.',
        ),
        'userName?': type('string').describe(
          "The User's first name, full name, or other identifier that the user would recognize as being their own. This name is only stored for the duration of the Link session, and is displayed to the user to reduce the effectiveness of phishing attacks.",
        ),
        'vendor?': type(
          "'TESLA' | 'BMW' | 'AUDI' | 'VOLKSWAGEN' | 'HYUNDAI' | 'PEUGEOT' | 'NISSAN'",
        ).describe(
          'Automatically skip to the credential input screen for this vendor, skipping the Vendor selection menu.',
        ),
      }),
    )
    .output(type({ 'linkState?': 'string' })),
  getVehicles: oc
    .route({
      method: 'GET',
      path: '/vehicles',
      tags: ['Vehicles'],
      summary: 'List Vehicles',
      successDescription: 'Successful',
    })
    .input(
      type({
        'field[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(Paths1vehicles1VehicleIdGetParameters1).array(),
        ),
      }),
    )
    .output(type(Paths1vehicles1VehicleIdGetResponses200ContentApplication1jsonSchema).array()),
  getVehiclesVehicleId: oc
    .route({
      method: 'GET',
      path: '/vehicles/{vehicleId}',
      tags: ['Vehicles'],
      summary: 'Get Vehicle',
      successDescription: 'Successful',
    })
    .input(
      type({
        vehicleId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'field[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'smartChargingPolicy' | 'chargeState' | 'location' | 'information' | 'odometer'",
          ).array(),
        ),
      }),
    )
    .output(
      type({
        'chargeState?':
          Paths1vehicles1VehicleId1chargeStateGetResponses200ContentApplication1jsonSchema,
        chargingLocationId: type('string').describe(
          'Id of the charging location the vehicle is currently positioned at (if any)',
        ),
        id: type('string').describe('Vehicle ID'),
        'information?':
          Paths1vehicles1VehicleId1informationGetResponses200ContentApplication1jsonSchema,
        isReachable: type('boolean').describe('Is the vehicle currently reachable?'),
        lastSeen: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The last time vehicle was successfully communicated with'),
        'location?': Paths1vehicles1VehicleId1locationGetResponses200ContentApplication1jsonSchema,
        'odometer?': Paths1vehicles1VehicleId1odometerGetResponses200ContentApplication1jsonSchema,
        'smartChargingPolicy?':
          Paths1vehicles1VehicleId1smartChargingPolicyPutRequestBodyContentApplication1jsonSchema,
      }),
    ),
  getVehiclesVehicleIdChargeState: oc
    .route({
      method: 'GET',
      path: '/vehicles/{vehicleId}/charge-state',
      tags: ['Vehicles'],
      summary: 'Get Vehicle Charge State',
      successDescription: 'Successful',
    })
    .output(
      type({
        'batteryCapacity?': type('number >= 0').describe(
          "Vehicle's maximum physical battery capacity in kWh. This number slowly decreases/degrades over time.",
        ),
        'batteryLevel?': type('number >= 0 & number <= 100').describe(
          'Remaining battery in percent',
        ),
        'chargeLimit?': type('number >= 0 & number <= 100').describe(
          'Charge limit, as a percent of `batteryCapacity`.',
        ),
        'chargeRate?': type('number >= 0').describe(
          'The current charge rate in kW.\n\nThis property is only available when the vehicle is charging, and is `null` any other time.',
        ),
        'chargeTimeRemaining?': type('number').describe(
          'Estimated time until the current charging intent is completed, in minutes.\n\nThis property is only available when the vehicle is charging, and is `null` any other time.',
        ),
        'isCharging?': type('boolean').describe('Current charging status of the vehicle'),
        'isChargingReasons?': type('unknown[]').describe(
          'Array of string constants that explain why the car is or is not charging. May contain multiple values.\n\n**Any:**\n- DEFAULT - the car is not being controlled by Enode\n\n**Not Charging:**\n- NOT_PLUGGED_IN - because the car is not plugged into a charger\n- FULLY_CHARGED - because the car is fully charged\n- MANUALLY_STOPPED - because the car has been manually commanded to stop charging\n- SMART_CHARGING_DELAY - because Smart Charging has identified an opportunity to delay charging until prices are lower\n\n**Charging:**\n- MANUALLY_STARTED - because the car has been manually commanded to start charging\n- SMART_CHARGING_ACTIVE - because Smart Charging has identified that this is an optimal time to charge\n- SMART_CHARGING_DEADLINE - because, regardless of price, charging must be active to meet the configured deadline',
        ),
        'isPluggedIn?': type('boolean').describe(
          'Indicates whether the vehicle is connected to a charging box (regardless of whether it is actually charging)',
        ),
        'range?': type('number >= 0').describe('Estimated remaining kilometers'),
      }),
    ),
  postVehiclesVehicleIdCharging: oc.route({
    method: 'POST',
    path: '/vehicles/{vehicleId}/charging',
    tags: ['Vehicles'],
    summary: 'Start / Stop Charging',
    description:
      'Instruct the vehicle to start or stop charging. \n\n#### Precedence over smart charging\nIf the vehicle is at a charging location where smart charging is activated:\n- a request to `start` charging will override smart charging and charging will stay on until fully charged. \n- a request to `stop` charging will override smart charging and charging will be kept off for the duration of the current smart charging cycle.\n\nThe smart charging settings are not altered by these actions.',
    successStatus: 204,
  }),
  getVehiclesVehicleIdInformation: oc
    .route({
      method: 'GET',
      path: '/vehicles/{vehicleId}/information',
      tags: ['Vehicles'],
      summary: 'Get Vehicle Information',
      successDescription: 'Descriptive information about the Vehicle',
    })
    .output(
      type({
        'brand?': type('string').describe('Vehicle brand'),
        'id?': type('string').describe('Vehicle ID'),
        'model?': type('string').describe('Vehicle model'),
        'year?': type('number.integer').describe('Vehicle production year'),
      }).describe('Descriptive information about the Vehicle'),
    ),
  getVehiclesVehicleIdLocation: oc
    .route({
      method: 'GET',
      path: '/vehicles/{vehicleId}/location',
      tags: ['Vehicles'],
      summary: 'Get Vehicle Location',
      successDescription: "Vehicle's GPS coordinates with timestamp",
    })
    .output(
      type({
        'lastUpdated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('ISO8601 UTC timestamp of last received location'),
        'latitude?': type('number').describe('Latitude in degrees'),
        'longitude?': type('number').describe('Longitude in degrees'),
      }).describe("Vehicle's GPS coordinates with timestamp"),
    ),
  getVehiclesVehicleIdOdometer: oc
    .route({
      method: 'GET',
      path: '/vehicles/{vehicleId}/odometer',
      tags: ['Vehicles'],
      summary: 'Get Vehicle Odometer',
      successDescription: "Vehicle's odometer with timestamp",
    })
    .output(
      type({
        'distance?': type('number').describe('Odometer in kilometers'),
        'lastUpdated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('ISO8601 UTC timestamp of last received odometer update'),
      }).describe("Vehicle's odometer with timestamp"),
    ),
  getVehiclesVehicleIdSmartChargingPolicy: oc
    .route({
      method: 'GET',
      path: '/vehicles/{vehicleId}/smart-charging-policy',
      tags: ['Vehicles'],
      summary: 'Get Vehicle Smart Charging Policy',
      successDescription: 'Successful',
    })
    .output(
      Paths1vehicles1VehicleId1smartChargingPolicyPutRequestBodyContentApplication1jsonSchema,
    ),
  putVehiclesVehicleIdSmartChargingPolicy: oc
    .route({
      method: 'PUT',
      path: '/vehicles/{vehicleId}/smart-charging-policy',
      tags: ['Vehicles'],
      summary: 'Update Vehicle Smart Charging Policy',
      description: 'Updates the Smart Charging settings for a vehicle',
      successDescription: 'Successful',
    })
    .input(
      type({
        vehicleId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'deadline?': type('string')
          .and(/\d{2}:\d{2}/)
          .describe(
            'The deadline for fully charging the vehicle. Smart charging does not work without setting a deadline. The deadline is expressed as a time on a 24h clock in UTC',
          ),
        'isEnabled?': type('boolean').describe(
          "When enabled, this vehicle's charging status may be controlled by Smart Charging.",
        ),
      }),
    )
    .output(
      Paths1vehicles1VehicleId1smartChargingPolicyPutRequestBodyContentApplication1jsonSchema,
    ),
  postVehiclesVehicleIdWatch: oc
    .route({
      method: 'POST',
      path: '/vehicles/{vehicleId}/watch',
      tags: ['Vehicles'],
      summary: 'Start Watching Vehicle',
      description:
        "Temporarily triggers high-rate updates of the vehicle's properties, and this state expires automatically. This gives you a way to tell us that user may be interacting with your application and are expecting as-fast-as-possible updates on the status of their vehicle in your UI.\n\nAny data changes resulting from this high-rate updating are reflected everywhere, whether you pull data from the `Vehicles` endpoint, or recieve it via the [Firehose Webhook](#tag/Webhooks)\n\nThe specifics of the expiration times, watch behaviors, and change thresholds are tuned by us to make sure that they work as expected, without causing undue interruption to the vehicle. For many vendors, it is not appropriate to let the high-rate monitoring last indefinitely, as it will keep systems within the car awake that should be allowed to fall into low-power/standby modes.\n",
      successDescription: 'Successful',
    })
    .input(
      type({
        vehicleId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'properties?': type(
          "'BATTERY_LEVEL' | 'RANGE' | 'IS_PLUGGED_IN' | 'IS_CHARGING' | 'IS_CHARGING_REASONS' | 'LOCATION'",
        ).describe('Array of vehicle properties to watch'),
      }),
    )
    .output(Paths1vehicles1VehicleId1watchPostRequestBodyContentApplication1jsonSchema),
  putWebhooksFirehose: oc
    .route({
      method: 'PUT',
      path: '/webhooks/firehose',
      tags: ['Webhooks 🧪'],
      summary: 'Update Firehose Webhook',
      successStatus: 204,
    })
    .input(
      type({
        'secret?': type('string').describe(
          'A cryptographically secure secret, generated and provided by your client',
        ),
        'url?': type('string').describe(
          'The HTTPS url to which Enode should POST the event payload when a watched property changes',
        ),
      }),
    ),
  postWebhooksFirehoseTest: oc.route({
    method: 'POST',
    path: '/webhooks/firehose/test',
    tags: ['Webhooks 🧪'],
    summary: 'Test Firehose Webhook',
    description: 'Trigger a test payload to be sent to your configured Firehose Webhook url.',
    successStatus: 201,
  }),
}
