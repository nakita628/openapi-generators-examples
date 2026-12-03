import { oc } from '@orpc/contract'
import * as z from 'zod'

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
      z.object({
        'field[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['chargeState', 'location'])),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(Paths1chargers1ChargerIdGetResponses200ContentApplication1jsonSchema)),
  getChargersChargerId: oc
    .route({
      method: 'GET',
      path: '/chargers/{chargerId}',
      tags: ['Chargers'],
      summary: 'Get Charger',
      successDescription: 'Successful',
    })
    .input(z.object({ chargerId: z.string().min(1) }))
    .output(
      z.object({
        chargeState: z
          .object({
            chargeRate: z
              .number()
              .min(0)
              .meta({
                description:
                  'The current charge rate in kW.\n\nThis property is only available when the charger is actively charging a vehicle, and is `null` any other time.',
                examples: [40.1],
              })
              .exactOptional(),
            isCharging: z
              .boolean()
              .meta({ description: 'Current charging status', examples: [false] })
              .exactOptional(),
            isPluggedIn: z
              .boolean()
              .meta({
                description:
                  'Indicates whether the charger has a vehicle plugged into it (regardless of whether that vehicle is actually charging)',
                examples: [true],
              })
              .exactOptional(),
          })
          .exactOptional(),
        id: z.string().meta({ description: 'Charger ID' }).exactOptional(),
        information: z
          .object({
            brand: z
              .string()
              .meta({ description: 'Charger brand', examples: ['Easee'] })
              .exactOptional(),
            id: z
              .string()
              .meta({
                description: 'Charger ID',
                examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'],
              })
              .exactOptional(),
            model: z
              .string()
              .meta({ description: 'Charger model', examples: ['Home'] })
              .exactOptional(),
            year: z
              .int()
              .meta({ description: 'Charger production year', examples: [2020] })
              .exactOptional(),
          })
          .meta({ description: 'Descriptive information about the Charger' })
          .exactOptional(),
        isReachable: z
          .boolean()
          .meta({ description: 'Is the charger currently reachable?' })
          .exactOptional(),
        lastSeen: z.iso
          .date()
          .meta({ description: 'The last time the charger was successfully communicated with' })
          .exactOptional(),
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
      z.object({
        chargerId: z.string().min(1),
        action: z
          .enum(['START', 'STOP'])
          .meta({ description: 'Charging action to perform', examples: ['START'] }),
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
    .output(z.array(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema)),
  postChargingLocations: oc
    .route({
      method: 'POST',
      path: '/charging-locations',
      tags: ['Charging Locations'],
      summary: 'Create Charging Location',
      successStatus: 201,
    })
    .input(
      z.object({
        id: z
          .uuid()
          .meta({
            description: 'Charging Location ID',
            examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'],
            readOnly: true,
          }),
        latitude: z
          .number()
          .meta({ description: 'Latitude in degrees', examples: [59.911491] })
          .exactOptional(),
        longitude: z
          .number()
          .meta({ description: 'Longitude in degrees', examples: [10.757933] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'User-supplied name for the Charging Location', examples: ['Home'] })
          .exactOptional(),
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
    .input(z.object({ chargingLocationId: z.string() }))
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
    .input(z.object({ chargingLocationId: z.string() }))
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
    .input(z.object({ chargingLocationId: z.string() })),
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
      z
        .array(
          z
            .object({
              displayName: z
                .string()
                .meta({ description: 'Displayable name of the Vendor', examples: ['Tesla'] })
                .exactOptional(),
              status: z
                .enum(['READY', 'ELEVATED_ERROR_RATE', 'OUTAGE'])
                .meta({ description: 'Ready-state of the Vendor', examples: ['READY'] })
                .exactOptional(),
              vendor: Paths1me1vendors1VendorDeleteParameters0Schema.exactOptional(),
            })
            .meta({ description: 'Vendor status and metadata' }),
        )
        .meta({
          examples: [
            [
              { displayName: 'Tesla', status: 'READY', vendor: 'TESLA' },
              { displayName: 'BMW', status: 'READY', vendor: 'BMW' },
              { displayName: 'Audi', status: 'READY', vendor: 'AUDI' },
            ],
          ],
        }),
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
      z.object({
        id: z
          .string()
          .min(1)
          .meta({ examples: ['123456789-ABc'] })
          .exactOptional(),
        linkedVendors: z
          .array(
            z.object({
              isValid: z
                .boolean()
                .meta({
                  description:
                    'Whether the provided credentials are currently valid. A `false` value here indicates that a credential has become invalidated, and [Link User](#operation/postUsersUseridLink) should be used to get new credentials from this user.',
                })
                .exactOptional(),
              vendor: Paths1me1vendors1VendorDeleteParameters0Schema.exactOptional(),
            }),
          )
          .exactOptional(),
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
      z.object({
        vendor: z
          .enum(['TESLA', 'BMW', 'AUDI', 'VOLKSWAGEN', 'HYUNDAI', 'PEUGEOT', 'NISSAN'])
          .meta({ description: 'Vendor ID', examples: ['TESLA'] }),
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
      z.object({
        resolution: z.enum(['HOUR', 'DAY', 'WEEK', 'MONTH', 'YEAR']).default('DAY').exactOptional(),
        startDate: z.iso.date(),
        endDate: z.iso.date().exactOptional(),
        vehicleId: z.string().min(1).exactOptional(),
        chargingLocationId: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .array(
          z.object({
            costSum: z.number().meta({ description: 'Total cost in <CURRENCY>', examples: [3.14] }),
            date: z.iso
              .date()
              .meta({ description: 'The start date of this sample within the timeseries' }),
            kw: z
              .object({
                max: z.number().meta({ examples: [78] }),
                mean: z.number().meta({ examples: [61] }),
                min: z.number().meta({ examples: [0] }),
              })
              .meta({ description: 'Aggregate statistics for charge rate in kW' }),
            kwhSum: z
              .number()
              .meta({ description: 'Total power consumption in kWh', examples: [120] }),
            price: z
              .object({
                max: z.number().meta({ examples: [78] }),
                mean: z.number().meta({ examples: [61] }),
                min: z.number().meta({ examples: [0] }),
              })
              .meta({ description: 'Aggregate statistics for power price (<CURRENCY> per kWh)' }),
          }),
        )
        .meta({
          examples: [
            [
              {
                costSum: 3.14,
                date: '2021-01-19T09:37:36.845Z',
                kw: { max: 78, mean: 61, min: 0 },
                kwhSum: 120,
                price: { max: 14.4, mean: 14.1, min: 13.8 },
              },
            ],
          ],
        }),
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
    .input(z.object({ userId: z.string().min(1) })),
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
    .input(z.object({ userId: z.string().min(1) })),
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
      z.object({
        userId: z.string().min(1),
        forceLanguage: z
          .string()
          .meta({
            description:
              "BCP47 language code - Force the Link UI to prefer the specified language. If omitted, the UI will default to the user's browser default language.",
            examples: ['nb-NO'],
          })
          .exactOptional(),
        linkMultiple: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Allow multiple car vendors to be linked during a single Link session. Automatically disabled if `vendor` is set.',
          })
          .exactOptional(),
        userImage: z
          .string()
          .meta({
            description:
              'Full URL to an image that the user would recognize as being their own. This URL is only stored for the duration of the Link session, and is displayed to the user to reduce the effectiveness of phishing attacks.',
            examples: ['https://cdn.website.example/user/x/profile.jpg'],
          })
          .exactOptional(),
        userName: z
          .string()
          .meta({
            description:
              "The User's first name, full name, or other identifier that the user would recognize as being their own. This name is only stored for the duration of the Link session, and is displayed to the user to reduce the effectiveness of phishing attacks.",
            examples: ['Ola'],
          })
          .exactOptional(),
        vendor: z
          .enum(['TESLA', 'BMW', 'AUDI', 'VOLKSWAGEN', 'HYUNDAI', 'PEUGEOT', 'NISSAN'])
          .meta({
            description:
              'Automatically skip to the credential input screen for this vendor, skipping the Vendor selection menu.',
            examples: ['TESLA'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        linkState: z
          .string()
          .meta({ examples: ['ZjE2MzMxMGFiYmU4MzcxOTU1ZmRjMTU5NGU2ZmE4YTU3NjViMzIwY2YzNG'] })
          .exactOptional(),
      }),
    ),
  getVehicles: oc
    .route({
      method: 'GET',
      path: '/vehicles',
      tags: ['Vehicles'],
      summary: 'List Vehicles',
      successDescription: 'Successful',
    })
    .input(
      z.object({
        'field[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.lazy(() => Paths1vehicles1VehicleIdGetParameters1)),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(Paths1vehicles1VehicleIdGetResponses200ContentApplication1jsonSchema)),
  getVehiclesVehicleId: oc
    .route({
      method: 'GET',
      path: '/vehicles/{vehicleId}',
      tags: ['Vehicles'],
      summary: 'Get Vehicle',
      successDescription: 'Successful',
    })
    .input(
      z.object({
        vehicleId: z.string().min(1),
        'field[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['smartChargingPolicy', 'chargeState', 'location', 'information', 'odometer']),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        chargeState:
          Paths1vehicles1VehicleId1chargeStateGetResponses200ContentApplication1jsonSchema.exactOptional(),
        chargingLocationId: z
          .string()
          .meta({
            description:
              'Id of the charging location the vehicle is currently positioned at (if any)',
            examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'],
          }),
        id: z.string().meta({ description: 'Vehicle ID' }),
        information:
          Paths1vehicles1VehicleId1informationGetResponses200ContentApplication1jsonSchema.exactOptional(),
        isReachable: z.boolean().meta({ description: 'Is the vehicle currently reachable?' }),
        lastSeen: z.iso
          .date()
          .meta({ description: 'The last time vehicle was successfully communicated with' }),
        location:
          Paths1vehicles1VehicleId1locationGetResponses200ContentApplication1jsonSchema.exactOptional(),
        odometer:
          Paths1vehicles1VehicleId1odometerGetResponses200ContentApplication1jsonSchema.exactOptional(),
        smartChargingPolicy:
          Paths1vehicles1VehicleId1smartChargingPolicyPutRequestBodyContentApplication1jsonSchema.exactOptional(),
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
      z.object({
        batteryCapacity: z
          .number()
          .min(0)
          .meta({
            description:
              "Vehicle's maximum physical battery capacity in kWh. This number slowly decreases/degrades over time.",
            examples: [73.21],
          })
          .exactOptional(),
        batteryLevel: z
          .number()
          .min(0)
          .max(100)
          .meta({ description: 'Remaining battery in percent', examples: ['38'] })
          .exactOptional(),
        chargeLimit: z
          .number()
          .min(0)
          .max(100)
          .meta({ description: 'Charge limit, as a percent of `batteryCapacity`.', examples: [80] })
          .exactOptional(),
        chargeRate: z
          .number()
          .min(0)
          .meta({
            description:
              'The current charge rate in kW.\n\nThis property is only available when the vehicle is charging, and is `null` any other time.',
            examples: [40.1],
          })
          .exactOptional(),
        chargeTimeRemaining: z
          .number()
          .meta({
            description:
              'Estimated time until the current charging intent is completed, in minutes.\n\nThis property is only available when the vehicle is charging, and is `null` any other time.',
            examples: [319],
          })
          .exactOptional(),
        isCharging: z
          .boolean()
          .meta({ description: 'Current charging status of the vehicle', examples: [false] })
          .exactOptional(),
        isChargingReasons: z
          .array(z.union([z.strictObject({ override: z.literal(true) }), z.literal('DEFAULT')]))
          .meta({
            description:
              'Array of string constants that explain why the car is or is not charging. May contain multiple values.\n\n**Any:**\n- DEFAULT - the car is not being controlled by Enode\n\n**Not Charging:**\n- NOT_PLUGGED_IN - because the car is not plugged into a charger\n- FULLY_CHARGED - because the car is fully charged\n- MANUALLY_STOPPED - because the car has been manually commanded to stop charging\n- SMART_CHARGING_DELAY - because Smart Charging has identified an opportunity to delay charging until prices are lower\n\n**Charging:**\n- MANUALLY_STARTED - because the car has been manually commanded to start charging\n- SMART_CHARGING_ACTIVE - because Smart Charging has identified that this is an optimal time to charge\n- SMART_CHARGING_DEADLINE - because, regardless of price, charging must be active to meet the configured deadline',
            examples: [['SMART_CHARGING_DELAY']],
          })
          .exactOptional(),
        isPluggedIn: z
          .boolean()
          .meta({
            description:
              'Indicates whether the vehicle is connected to a charging box (regardless of whether it is actually charging)',
            examples: [true],
          })
          .exactOptional(),
        range: z
          .number()
          .min(0)
          .meta({ description: 'Estimated remaining kilometers', examples: ['127.5'] })
          .exactOptional(),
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
      z
        .object({
          brand: z
            .string()
            .meta({ description: 'Vehicle brand', examples: ['Tesla'] })
            .exactOptional(),
          id: z
            .string()
            .meta({ description: 'Vehicle ID', examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'] })
            .exactOptional(),
          model: z
            .string()
            .meta({ description: 'Vehicle model', examples: ['Model S P85'] })
            .exactOptional(),
          year: z
            .int()
            .meta({ description: 'Vehicle production year', examples: [2020] })
            .exactOptional(),
        })
        .meta({ description: 'Descriptive information about the Vehicle' }),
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
      z
        .object({
          lastUpdated: z.iso
            .date()
            .meta({
              description: 'ISO8601 UTC timestamp of last received location',
              examples: ['2020-04-07T17:04:26Z'],
            })
            .exactOptional(),
          latitude: z
            .number()
            .meta({ description: 'Latitude in degrees', examples: [59.911491] })
            .exactOptional(),
          longitude: z
            .number()
            .meta({ description: 'Longitude in degrees', examples: [10.757933] })
            .exactOptional(),
        })
        .meta({ description: "Vehicle's GPS coordinates with timestamp" }),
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
      z
        .object({
          distance: z
            .number()
            .meta({ description: 'Odometer in kilometers', examples: [24650] })
            .exactOptional(),
          lastUpdated: z.iso
            .date()
            .meta({
              description: 'ISO8601 UTC timestamp of last received odometer update',
              examples: ['2020-01-07T16:21:76Z'],
            })
            .exactOptional(),
        })
        .meta({ description: "Vehicle's odometer with timestamp" }),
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
      z.object({
        vehicleId: z.string().min(1),
        deadline: z
          .string()
          .regex(/\d{2}:\d{2}/)
          .meta({
            description:
              'The deadline for fully charging the vehicle. Smart charging does not work without setting a deadline. The deadline is expressed as a time on a 24h clock in UTC',
            examples: ['08:00'],
          })
          .exactOptional(),
        isEnabled: z
          .boolean()
          .meta({
            description:
              "When enabled, this vehicle's charging status may be controlled by Smart Charging.",
            examples: [true],
          })
          .exactOptional(),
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
      z.object({
        vehicleId: z.string().min(1),
        properties: z
          .enum([
            'BATTERY_LEVEL',
            'RANGE',
            'IS_PLUGGED_IN',
            'IS_CHARGING',
            'IS_CHARGING_REASONS',
            'LOCATION',
          ])
          .meta({
            description: 'Array of vehicle properties to watch',
            examples: [['LOCATION', 'BATTERY_LEVEL']],
          })
          .exactOptional(),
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
      z.object({
        secret: z
          .string()
          .meta({
            description: 'A cryptographically secure secret, generated and provided by your client',
            examples: ['0Kvs1tAUQ69FOMBiWlt5XJSrruXMhWDiVbyrWaNm'],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'The HTTPS url to which Enode should POST the event payload when a watched property changes',
            examples: ['https://brainpower.co/enode-webhooks/firehose'],
          })
          .exactOptional(),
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
