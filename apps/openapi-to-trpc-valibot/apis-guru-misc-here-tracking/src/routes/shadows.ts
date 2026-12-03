import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const shadowsRouter = t.router({
  postShadowsV2Batch: t.procedure
    .input(
      v.object({
        after: v.optional(v.pipe(v.number(), v.minValue(0))),
        appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
        body: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description(
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                ),
              ),
            ),
            v.minLength(1),
            v.maxLength(100),
          ),
          v.description('An array of trackingIds of devices'),
          v.metadata({
            examples: [
              [
                'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
                'HERE-b0146d7b-2e46-4cee-bc71-6da03ba2da85',
              ],
            ],
          }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              appId: v.pipe(
                v.pipe(v.string(), v.minCodePoints(8)),
                v.description(
                  'Virtual device application ID, only present when the device is virtual',
                ),
              ),
              body: v.pipe(
                v.partial(
                  v.object({
                    desired: v.pipe(
                      v.partial(
                        v.object({
                          payload: v.pipe(
                            v.object({}),
                            v.description(
                              'A free format JSON object.\nThe maximum size is 1000B.\n',
                            ),
                          ),
                          system: v.pipe(
                            v.object({
                              detectOutliers: v.optional(
                                v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'A boolean value that sets outlier detection on or off',
                                  ),
                                ),
                              ),
                              disableTracking: v.optional(
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      periods: v.pipe(
                                        v.pipe(
                                          v.array(
                                            v.partial(
                                              v.object({
                                                begin: v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.integer(),
                                                    v.minValue(2),
                                                    v.maxValue(4102448400000),
                                                  ),
                                                  v.description(
                                                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                                  ),
                                                ),
                                                end: v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.integer(),
                                                    v.minValue(2),
                                                    v.maxValue(4102448400000),
                                                  ),
                                                  v.description(
                                                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                                  ),
                                                ),
                                              }),
                                            ),
                                          ),
                                          v.minLength(0),
                                          v.maxLength(1),
                                        ),
                                        v.description(
                                          'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                                        ),
                                      ),
                                      position: v.pipe(
                                        v.union([
                                          v.pipe(
                                            v.literal('all'),
                                            v.description(
                                              'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                                            ),
                                          ),
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.picklist([
                                                  'bt',
                                                  'country',
                                                  'gsm',
                                                  'wcdma',
                                                  'tdscdma',
                                                  'lte',
                                                  'cdma',
                                                  'wlan',
                                                  'gps',
                                                ]),
                                                v.description(
                                                  'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                                ),
                                              ),
                                            ),
                                            v.minLength(1),
                                          ),
                                          v.pipe(
                                            v.literal(''),
                                            v.description(
                                              'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                                            ),
                                          ),
                                        ]),
                                        v.description('Define position methods to be disabled'),
                                      ),
                                      sensors: v.pipe(
                                        v.union([
                                          v.pipe(
                                            v.literal('all'),
                                            v.description(
                                              'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                                            ),
                                          ),
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.picklist([
                                                  'accelerationG',
                                                  'deviceIsAttached',
                                                  'deviceIsStationary',
                                                  'batteryIsCharging',
                                                  'batteryLevel',
                                                  'pressureHpa',
                                                  'relativeHumidity',
                                                  'deviceIsTampered',
                                                  'temperatureC',
                                                  'tiltDegree',
                                                ]),
                                                v.description(
                                                  'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                                ),
                                              ),
                                            ),
                                            v.minLength(1),
                                          ),
                                          v.pipe(
                                            v.literal(''),
                                            v.description(
                                              'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                                            ),
                                          ),
                                        ]),
                                        v.description('Define sensors to be disabled'),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                                  ),
                                ),
                              ),
                              lastModifiedGeofenceTimestamp: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(0),
                                  v.maxValue(4102448400000),
                                ),
                                v.description(
                                  "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                                ),
                              ),
                              rate: v.optional(
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      distanceM: v.pipe(
                                        v.pipe(v.number(), v.minValue(0)),
                                        v.description(
                                          'Send an update if the device has moved farther than the specified distance in meters',
                                        ),
                                      ),
                                      sampleMs: v.pipe(
                                        v.pipe(v.number(), v.minValue(0)),
                                        v.description(
                                          'The rate at which to sample signals in milliseconds',
                                        ),
                                      ),
                                      sendMs: v.pipe(
                                        v.pipe(v.number(), v.minValue(0)),
                                        v.description(
                                          'The rate at which to send sample results in milliseconds',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'This can be used to specify the rates at which the device performs certain tasks.',
                                  ),
                                ),
                              ),
                              sensorAlarmConfig: v.optional(
                                v.pipe(
                                  v.object({
                                    alertAccelerationGMax: v.optional(
                                      v.pipe(
                                        v.number(),
                                        v.description(
                                          'An upper threshold value for acceleration in g-forces.',
                                        ),
                                      ),
                                    ),
                                    alertAccelerationGMin: v.optional(
                                      v.pipe(
                                        v.number(),
                                        v.description(
                                          'A lower threshold value for acceleration in g-forces.',
                                        ),
                                      ),
                                    ),
                                    alertBatteryLevelPMax: v.optional(
                                      v.pipe(
                                        v.number(),
                                        v.description(
                                          'An upper threshold value for battery level percentage.',
                                        ),
                                      ),
                                    ),
                                    alertBatteryLevelPMin: v.optional(
                                      v.pipe(
                                        v.number(),
                                        v.description(
                                          'A lower threshold value for battery level percentage.',
                                        ),
                                      ),
                                    ),
                                    alertPressureHpaMax: v.optional(
                                      v.pipe(
                                        v.number(),
                                        v.description(
                                          'An upper threshold value for pressure in hectopascals.',
                                        ),
                                      ),
                                    ),
                                    alertPressureHpaMin: v.optional(
                                      v.pipe(
                                        v.number(),
                                        v.description(
                                          'A lower threshold value for pressure in hectopascals.',
                                        ),
                                      ),
                                    ),
                                    alertRelativeHumidityMax: v.optional(
                                      v.pipe(
                                        v.number(),
                                        v.description(
                                          'An upper threshold value for relative humidity percentage.',
                                        ),
                                      ),
                                    ),
                                    alertRelativeHumidityMin: v.optional(
                                      v.pipe(
                                        v.number(),
                                        v.description(
                                          'A lower threshold value for relative humidity percentage.',
                                        ),
                                      ),
                                    ),
                                    alertTemperatureCMax: v.optional(
                                      v.pipe(
                                        v.number(),
                                        v.description(
                                          'An upper threshold value for temperature in degrees Celsius.',
                                        ),
                                      ),
                                    ),
                                    alertTemperatureCMin: v.optional(
                                      v.pipe(
                                        v.number(),
                                        v.description(
                                          'A lower threshold value for temperature in degrees Celsius.',
                                        ),
                                      ),
                                    ),
                                    alertTiltDegreeMax: v.optional(
                                      v.pipe(
                                        v.number(),
                                        v.description(
                                          'An upper threshold value for tilt in degrees.',
                                        ),
                                      ),
                                    ),
                                    alertTiltDegreeMin: v.optional(
                                      v.pipe(
                                        v.number(),
                                        v.description(
                                          'A lower threshold value for tilt in degrees.',
                                        ),
                                      ),
                                    ),
                                    isAttachAlertEnabled: v.pipe(
                                      v.optional(v.boolean(), false),
                                      v.description(
                                        'True if attach sensor alert in device is enabled.',
                                      ),
                                    ),
                                    isTamperAlertEnabled: v.pipe(
                                      v.optional(v.boolean(), false),
                                      v.description(
                                        'True if tamper sensor alert in device is enabled.',
                                      ),
                                    ),
                                  }),
                                  v.description('The device sensors alarm configuration.\n'),
                                ),
                              ),
                              sensorLoggingConfigurations: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.array(
                                      v.strictObject({
                                        samplingFrequency: v.optional(
                                          v.pipe(
                                            v.pipe(v.number(), v.minValue(1)),
                                            v.description(
                                              'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                                            ),
                                          ),
                                        ),
                                        type: v.pipe(
                                          v.picklist([
                                            'acceleration',
                                            'pressure',
                                            'temperature',
                                            'humidity',
                                            'gnss',
                                          ]),
                                          v.description(
                                            'Type of single sensor logging configuration',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.minLength(0),
                                    v.maxLength(5),
                                  ),
                                  v.description(
                                    'An array of objects that holds sensor logging configurations',
                                  ),
                                ),
                              ),
                              sensorLoggingEnabled: v.optional(
                                v.pipe(
                                  v.boolean(),
                                  v.description('Flag that sets sensor logging on or off'),
                                ),
                              ),
                              stateVersion: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(0)),
                                v.description(
                                  'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                                ),
                              ),
                              syncGeofences: v.optional(
                                v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'A boolean value that sets efficient geofencing on or off',
                                  ),
                                ),
                              ),
                              wlanConfigurations: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.array(
                                      v.strictObject({
                                        password: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.minCodePoints(8),
                                              v.maxCodePoints(63),
                                            ),
                                            v.description(
                                              "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                                            ),
                                          ),
                                        ),
                                        securityMode: v.pipe(
                                          v.picklist(['none', 'wpa2psk']),
                                          v.description('Selected security mode'),
                                        ),
                                        ssid: v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.minCodePoints(1),
                                            v.maxCodePoints(32),
                                          ),
                                          v.description(
                                            'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                                          ),
                                        ),
                                        ssidIsHidden: v.optional(
                                          v.pipe(
                                            v.boolean(),
                                            v.description('Flag that informs if SSID is hidden'),
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.minLength(0),
                                    v.maxLength(10),
                                  ),
                                  v.description(
                                    'An array of objects that holds wlan configurations',
                                  ),
                                ),
                              ),
                              wlanConnectivityEnabled: v.optional(
                                v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'A boolean value that sets wlan connectivity on or off',
                                  ),
                                ),
                              ),
                            }),
                            v.description('Contains device configuration settings.\n'),
                          ),
                          timestamp: v.pipe(
                            v.pipe(
                              v.number(),
                              v.integer(),
                              v.minValue(2),
                              v.maxValue(4102448400000),
                            ),
                            v.description(
                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description('The desired shadow of the device.\n'),
                    ),
                    reported: v.pipe(
                      v.partial(
                        v.object({
                          payload: v.pipe(
                            v.object({}),
                            v.description(
                              'A free format JSON object.\nThe maximum size is 1000B.\n',
                            ),
                          ),
                          position: v.pipe(
                            v.object({
                              accuracy: v.pipe(
                                v.pipe(v.number(), v.minValue(0)),
                                v.description(
                                  "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                ),
                              ),
                              alt: v.optional(
                                v.pipe(
                                  v.number(),
                                  v.description(
                                    'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                                  ),
                                ),
                              ),
                              altaccuracy: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.minValue(0)),
                                  v.description(
                                    "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                                  ),
                                ),
                              ),
                              confidence: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(50), v.maxValue(95)),
                                  v.description(
                                    'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                                  ),
                                ),
                              ),
                              floor: v.optional(
                                v.pipe(
                                  v.object({
                                    id: v.pipe(v.string(), v.description('The building id')),
                                    level: v.pipe(
                                      v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                                      v.description('The floor in the building in integer format'),
                                    ),
                                    name: v.pipe(v.string(), v.description('The building name')),
                                  }),
                                  v.description('The building where the measurements were taken'),
                                ),
                              ),
                              heading: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(359)),
                                  v.description(
                                    'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                                  ),
                                ),
                              ),
                              lat: v.pipe(
                                v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                                v.description(
                                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                ),
                              ),
                              lng: v.pipe(
                                v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                                v.description(
                                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                ),
                              ),
                              satellitecount: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
                                  v.description(
                                    "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                                  ),
                                ),
                              ),
                              speed: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                                  v.description(
                                    'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                                  ),
                                ),
                              ),
                              timestamp: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(2),
                                    v.maxValue(4102448400000),
                                  ),
                                  v.description('Timestamp of the position'),
                                ),
                              ),
                              type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                                  ),
                                ),
                              ),
                              wlancount: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(254)),
                                  v.description(
                                    "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                                  ),
                                ),
                              ),
                            }),
                            v.description('The device location'),
                          ),
                          system: v.pipe(
                            v.partial(
                              v.object({
                                client: v.pipe(
                                  v.partial(
                                    v.object({
                                      accelerometerSensorRange: v.pipe(
                                        v.pipe(
                                          v.array(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(-1000),
                                              v.maxValue(1000),
                                            ),
                                          ),
                                          v.maxLength(5),
                                        ),
                                        v.description(
                                          'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                                        ),
                                      ),
                                      diagnosticscode: v.pipe(
                                        v.number(),
                                        v.description('Device diagnostics code.'),
                                      ),
                                      diskquota: v.pipe(
                                        v.pipe(v.number(), v.minValue(0)),
                                        v.description('Available disk quota in kilobytes.'),
                                      ),
                                      firmware: v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.minCodePoints(1),
                                          v.maxCodePoints(150),
                                        ),
                                        v.description('Device firmware version information'),
                                      ),
                                      hasAccelerometerSensor: v.pipe(
                                        v.boolean(),
                                        v.description(
                                          'True if a device has a sensor to measure acceleration.',
                                        ),
                                      ),
                                      hasAttachSensor: v.pipe(
                                        v.boolean(),
                                        v.description(
                                          'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                                        ),
                                      ),
                                      hasHumiditySensor: v.pipe(
                                        v.boolean(),
                                        v.description(
                                          'True if a device has a sensor to measure humidity.',
                                        ),
                                      ),
                                      hasNoBattery: v.pipe(
                                        v.boolean(),
                                        v.description('False if a device has a battery.'),
                                      ),
                                      hasPressureSensor: v.pipe(
                                        v.boolean(),
                                        v.description(
                                          'True if a device has a sensor to measure pressure.',
                                        ),
                                      ),
                                      hasTamperSensor: v.pipe(
                                        v.boolean(),
                                        v.description(
                                          'True if a device has a sensor to detect if device is disassembled.',
                                        ),
                                      ),
                                      hasTemperatureSensor: v.pipe(
                                        v.boolean(),
                                        v.description(
                                          'True if a device has a sensor to measure temperature.',
                                        ),
                                      ),
                                      homenetwork: v.pipe(
                                        v.pipe(
                                          v.array(
                                            v.pipe(
                                              v.partial(
                                                v.object({
                                                  mcc: v.pipe(
                                                    v.pipe(
                                                      v.number(),
                                                      v.integer(),
                                                      v.minValue(200),
                                                      v.maxValue(999),
                                                    ),
                                                    v.description('Mobile Country Code'),
                                                  ),
                                                  mnc: v.pipe(
                                                    v.pipe(
                                                      v.number(),
                                                      v.integer(),
                                                      v.minValue(0),
                                                      v.maxValue(999),
                                                    ),
                                                    v.description('Mobile Network Code'),
                                                  ),
                                                  nid: v.pipe(
                                                    v.pipe(
                                                      v.number(),
                                                      v.integer(),
                                                      v.minValue(0),
                                                      v.maxValue(65535),
                                                    ),
                                                    v.description('Network Id, NID'),
                                                  ),
                                                  sid: v.pipe(
                                                    v.pipe(
                                                      v.number(),
                                                      v.integer(),
                                                      v.minValue(1),
                                                      v.maxValue(32767),
                                                    ),
                                                    v.description('System Id, SID'),
                                                  ),
                                                }),
                                              ),
                                              v.description(
                                                'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                                              ),
                                            ),
                                          ),
                                          v.maxLength(2),
                                        ),
                                        v.description(
                                          'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                                        ),
                                      ),
                                      manufacturer: v.pipe(
                                        v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
                                        v.description('Manufacturer of the device (hardware)'),
                                      ),
                                      model: v.pipe(
                                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                                        v.description('Model of the device (hardware)'),
                                      ),
                                      modules: v.pipe(
                                        v.pipe(
                                          v.array(
                                            v.pipe(
                                              v.partial(
                                                v.object({
                                                  firmwareVersion: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.minCodePoints(3),
                                                      v.maxCodePoints(60),
                                                    ),
                                                    v.description('Installed firmware version'),
                                                  ),
                                                  manufacturer: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.minCodePoints(2),
                                                      v.maxCodePoints(50),
                                                    ),
                                                    v.description('Manufacturer name'),
                                                  ),
                                                  model: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.minCodePoints(1),
                                                      v.maxCodePoints(50),
                                                    ),
                                                    v.description('Model or chip name'),
                                                  ),
                                                }),
                                              ),
                                              v.description(
                                                'Software information of an updateable chip.',
                                              ),
                                            ),
                                          ),
                                          v.maxLength(10),
                                        ),
                                        v.description(
                                          'Software information of all updateable chips.',
                                        ),
                                      ),
                                      name: v.pipe(
                                        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
                                        v.description(
                                          'Name of the client software accessing the HERE API',
                                        ),
                                      ),
                                      platform: v.pipe(
                                        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
                                        v.description(
                                          'Software platform information of the device, for example operating system name and version.',
                                        ),
                                      ),
                                      version: v.pipe(
                                        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(60)),
                                        v.description(
                                          'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description('Information about the client device.\n'),
                                  v.metadata({
                                    examples: [
                                      {
                                        accelerometerSensorRange: [2],
                                        diagnosticscode: 0,
                                        diskquota: 256,
                                        firmware: 'heroltexx...',
                                        hasAccelerometerSensor: true,
                                        hasAttachSensor: true,
                                        hasHumiditySensor: true,
                                        hasNoBattery: false,
                                        hasPressureSensor: true,
                                        hasTamperSensor: true,
                                        hasTemperatureSensor: true,
                                        homenetwork: [],
                                        manufacturer: 'Samsung',
                                        model: 'SM-G930F',
                                        name: 'HERE Tracker',
                                        platform: 'Android',
                                        version: '1.6.1',
                                      },
                                    ],
                                  }),
                                ),
                                computed: v.pipe(
                                  v.partial(
                                    v.object({
                                      lastMovedTimestamp: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description(
                                          'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                        ),
                                      ),
                                      moving: v.pipe(
                                        v.boolean(),
                                        v.description(
                                          'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                        ),
                                      ),
                                      online: v.pipe(
                                        v.boolean(),
                                        v.description(
                                          "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                                        ),
                                      ),
                                      outlier: v.pipe(
                                        v.object({
                                          correctedPosition: v.optional(
                                            v.pipe(
                                              v.object({
                                                accuracy: v.pipe(
                                                  v.pipe(v.number(), v.minValue(0)),
                                                  v.description(
                                                    "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                                  ),
                                                ),
                                                lat: v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.minValue(-90),
                                                    v.maxValue(90),
                                                  ),
                                                  v.description(
                                                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                                  ),
                                                ),
                                                lng: v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.minValue(-180),
                                                    v.maxValue(180),
                                                  ),
                                                  v.description(
                                                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                                  ),
                                                ),
                                                timestamp: v.optional(
                                                  v.pipe(
                                                    v.pipe(
                                                      v.number(),
                                                      v.integer(),
                                                      v.minValue(2),
                                                      v.maxValue(4102448400000),
                                                    ),
                                                    v.description(
                                                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                                    ),
                                                  ),
                                                ),
                                              }),
                                              v.description(
                                                'HERE Tracking estimate of more correct position.',
                                              ),
                                            ),
                                          ),
                                          reason: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Reason why position was considered to be an outlier.',
                                            ),
                                          ),
                                        }),
                                        v.description(
                                          'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'Values computed by HERE Tracking based on other data available.',
                                  ),
                                ),
                                iccid: v.pipe(
                                  v.pipe(v.string(), v.minCodePoints(18), v.maxCodePoints(22)),
                                  v.description(
                                    'SIM card integrated circuit card identifier (ICCID)',
                                  ),
                                ),
                                imsi: v.pipe(
                                  v.pipe(v.string(), v.regex(/^[0-9]{1,15}$/)),
                                  v.description("The IMSI of the device's SIM card.\n"),
                                  v.metadata({ examples: ['123456789012345'] }),
                                ),
                                mode: v.pipe(
                                  v.picklist(['unknown', 'normal', 'flight', 'transport', 'sleep']),
                                  v.description(
                                    "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                                  ),
                                ),
                                phoneNumber: v.pipe(
                                  v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/)),
                                  v.description(
                                    'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                                  ),
                                  v.metadata({ examples: ['+491234567890'] }),
                                ),
                                reportedSensorData: v.pipe(
                                  v.partial(
                                    v.object({
                                      accelerationG: v.pipe(
                                        v.pipe(v.number(), v.minValue(-100), v.maxValue(100)),
                                        v.description('A g-force value of acceleration.'),
                                      ),
                                      batteryIsCharging: v.pipe(
                                        v.boolean(),
                                        v.description('True if device battery is charging.'),
                                      ),
                                      batteryLevel: v.pipe(
                                        v.pipe(
                                          v.number(),
                                          v.integer(),
                                          v.minValue(0),
                                          v.maxValue(100),
                                        ),
                                        v.description('A value of percentage battery level.'),
                                      ),
                                      deviceIsAttached: v.pipe(
                                        v.boolean(),
                                        v.description('True if device is attached to an object.'),
                                      ),
                                      deviceIsStationary: v.pipe(
                                        v.boolean(),
                                        v.description("True if device hasn't detected movement."),
                                      ),
                                      deviceIsTampered: v.pipe(
                                        v.boolean(),
                                        v.description('True if device is tampered.'),
                                      ),
                                      pressureHpa: v.pipe(
                                        v.pipe(v.number(), v.minValue(300), v.maxValue(1500)),
                                        v.description('A value of pressure in hectopascal.'),
                                      ),
                                      relativeHumidity: v.pipe(
                                        v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                                        v.description('A value of relative humidity in percent.'),
                                      ),
                                      temperatureC: v.pipe(
                                        v.pipe(v.number(), v.minValue(-70), v.maxValue(100)),
                                        v.description('A value of temperature in celcius.'),
                                      ),
                                      tiltDegree: v.pipe(
                                        v.number(),
                                        v.description('A value of tilt in degrees.'),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'The last known device sensor data reported by the device.\n',
                                  ),
                                ),
                                stateVersion: v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                                  v.description(
                                    'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                            ),
                          ),
                          timestamp: v.pipe(
                            v.pipe(
                              v.number(),
                              v.integer(),
                              v.minValue(2),
                              v.maxValue(4102448400000),
                            ),
                            v.description(
                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
                      ),
                    ),
                  }),
                ),
                v.description('The data that Shadows persists for each device.\n'),
              ),
              externalId: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description(
                  'Virtual device external ID, only present when the device is virtual',
                ),
              ),
              statusCode: v.pipe(v.number(), v.integer()),
              trackingId: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description(
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                ),
              ),
            }),
          ),
        ),
        v.metadata({
          examples: [
            [
              {
                body: {
                  desired: {},
                  reported: {
                    position: { accuracy: 30, lat: 40, lng: 30.2 },
                    system: { phoneNumber: '+4917012345' },
                  },
                },
                statusCode: 200,
                trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
              },
              { statusCode: 404, trackingId: 'HERE-b0146d7b-2e46-4cee-bc71-6da03ba2da85' },
            ],
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShadowsV2Health: t.procedure
    .output(
      v.pipe(
        v.partial(v.object({ message: v.pipe(v.string(), v.description('Health status')) })),
        v.metadata({ examples: [{ message: 'healthy' }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShadowsV2Version: t.procedure
    .output(
      v.pipe(
        v.any(),
        v.description(
          'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShadowsV2TrackingId: t.procedure
    .input(
      v.object({
        appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            desired: v.pipe(
              v.partial(
                v.object({
                  payload: v.pipe(
                    v.object({}),
                    v.description('A free format JSON object.\nThe maximum size is 1000B.\n'),
                  ),
                  system: v.pipe(
                    v.object({
                      detectOutliers: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description('A boolean value that sets outlier detection on or off'),
                        ),
                      ),
                      disableTracking: v.optional(
                        v.pipe(
                          v.partial(
                            v.object({
                              periods: v.pipe(
                                v.pipe(
                                  v.array(
                                    v.partial(
                                      v.object({
                                        begin: v.pipe(
                                          v.pipe(
                                            v.number(),
                                            v.integer(),
                                            v.minValue(2),
                                            v.maxValue(4102448400000),
                                          ),
                                          v.description(
                                            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                          ),
                                        ),
                                        end: v.pipe(
                                          v.pipe(
                                            v.number(),
                                            v.integer(),
                                            v.minValue(2),
                                            v.maxValue(4102448400000),
                                          ),
                                          v.description(
                                            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                          ),
                                        ),
                                      }),
                                    ),
                                  ),
                                  v.minLength(0),
                                  v.maxLength(1),
                                ),
                                v.description(
                                  'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                                ),
                              ),
                              position: v.pipe(
                                v.union([
                                  v.pipe(
                                    v.literal('all'),
                                    v.description(
                                      'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                                    ),
                                  ),
                                  v.pipe(
                                    v.array(
                                      v.pipe(
                                        v.picklist([
                                          'bt',
                                          'country',
                                          'gsm',
                                          'wcdma',
                                          'tdscdma',
                                          'lte',
                                          'cdma',
                                          'wlan',
                                          'gps',
                                        ]),
                                        v.description(
                                          'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                        ),
                                      ),
                                    ),
                                    v.minLength(1),
                                  ),
                                  v.pipe(
                                    v.literal(''),
                                    v.description(
                                      'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                                    ),
                                  ),
                                ]),
                                v.description('Define position methods to be disabled'),
                              ),
                              sensors: v.pipe(
                                v.union([
                                  v.pipe(
                                    v.literal('all'),
                                    v.description(
                                      'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                                    ),
                                  ),
                                  v.pipe(
                                    v.array(
                                      v.pipe(
                                        v.picklist([
                                          'accelerationG',
                                          'deviceIsAttached',
                                          'deviceIsStationary',
                                          'batteryIsCharging',
                                          'batteryLevel',
                                          'pressureHpa',
                                          'relativeHumidity',
                                          'deviceIsTampered',
                                          'temperatureC',
                                          'tiltDegree',
                                        ]),
                                        v.description(
                                          'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                        ),
                                      ),
                                    ),
                                    v.minLength(1),
                                  ),
                                  v.pipe(
                                    v.literal(''),
                                    v.description(
                                      'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                                    ),
                                  ),
                                ]),
                                v.description('Define sensors to be disabled'),
                              ),
                            }),
                          ),
                          v.description(
                            'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                          ),
                        ),
                      ),
                      lastModifiedGeofenceTimestamp: v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4102448400000)),
                        v.description(
                          "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                        ),
                      ),
                      rate: v.optional(
                        v.pipe(
                          v.partial(
                            v.object({
                              distanceM: v.pipe(
                                v.pipe(v.number(), v.minValue(0)),
                                v.description(
                                  'Send an update if the device has moved farther than the specified distance in meters',
                                ),
                              ),
                              sampleMs: v.pipe(
                                v.pipe(v.number(), v.minValue(0)),
                                v.description(
                                  'The rate at which to sample signals in milliseconds',
                                ),
                              ),
                              sendMs: v.pipe(
                                v.pipe(v.number(), v.minValue(0)),
                                v.description(
                                  'The rate at which to send sample results in milliseconds',
                                ),
                              ),
                            }),
                          ),
                          v.description(
                            'This can be used to specify the rates at which the device performs certain tasks.',
                          ),
                        ),
                      ),
                      sensorAlarmConfig: v.optional(
                        v.pipe(
                          v.object({
                            alertAccelerationGMax: v.optional(
                              v.pipe(
                                v.number(),
                                v.description(
                                  'An upper threshold value for acceleration in g-forces.',
                                ),
                              ),
                            ),
                            alertAccelerationGMin: v.optional(
                              v.pipe(
                                v.number(),
                                v.description(
                                  'A lower threshold value for acceleration in g-forces.',
                                ),
                              ),
                            ),
                            alertBatteryLevelPMax: v.optional(
                              v.pipe(
                                v.number(),
                                v.description(
                                  'An upper threshold value for battery level percentage.',
                                ),
                              ),
                            ),
                            alertBatteryLevelPMin: v.optional(
                              v.pipe(
                                v.number(),
                                v.description(
                                  'A lower threshold value for battery level percentage.',
                                ),
                              ),
                            ),
                            alertPressureHpaMax: v.optional(
                              v.pipe(
                                v.number(),
                                v.description(
                                  'An upper threshold value for pressure in hectopascals.',
                                ),
                              ),
                            ),
                            alertPressureHpaMin: v.optional(
                              v.pipe(
                                v.number(),
                                v.description(
                                  'A lower threshold value for pressure in hectopascals.',
                                ),
                              ),
                            ),
                            alertRelativeHumidityMax: v.optional(
                              v.pipe(
                                v.number(),
                                v.description(
                                  'An upper threshold value for relative humidity percentage.',
                                ),
                              ),
                            ),
                            alertRelativeHumidityMin: v.optional(
                              v.pipe(
                                v.number(),
                                v.description(
                                  'A lower threshold value for relative humidity percentage.',
                                ),
                              ),
                            ),
                            alertTemperatureCMax: v.optional(
                              v.pipe(
                                v.number(),
                                v.description(
                                  'An upper threshold value for temperature in degrees Celsius.',
                                ),
                              ),
                            ),
                            alertTemperatureCMin: v.optional(
                              v.pipe(
                                v.number(),
                                v.description(
                                  'A lower threshold value for temperature in degrees Celsius.',
                                ),
                              ),
                            ),
                            alertTiltDegreeMax: v.optional(
                              v.pipe(
                                v.number(),
                                v.description('An upper threshold value for tilt in degrees.'),
                              ),
                            ),
                            alertTiltDegreeMin: v.optional(
                              v.pipe(
                                v.number(),
                                v.description('A lower threshold value for tilt in degrees.'),
                              ),
                            ),
                            isAttachAlertEnabled: v.pipe(
                              v.optional(v.boolean(), false),
                              v.description('True if attach sensor alert in device is enabled.'),
                            ),
                            isTamperAlertEnabled: v.pipe(
                              v.optional(v.boolean(), false),
                              v.description('True if tamper sensor alert in device is enabled.'),
                            ),
                          }),
                          v.description('The device sensors alarm configuration.\n'),
                        ),
                      ),
                      sensorLoggingConfigurations: v.optional(
                        v.pipe(
                          v.pipe(
                            v.array(
                              v.strictObject({
                                samplingFrequency: v.optional(
                                  v.pipe(
                                    v.pipe(v.number(), v.minValue(1)),
                                    v.description(
                                      'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                                    ),
                                  ),
                                ),
                                type: v.pipe(
                                  v.picklist([
                                    'acceleration',
                                    'pressure',
                                    'temperature',
                                    'humidity',
                                    'gnss',
                                  ]),
                                  v.description('Type of single sensor logging configuration'),
                                ),
                              }),
                            ),
                            v.minLength(0),
                            v.maxLength(5),
                          ),
                          v.description(
                            'An array of objects that holds sensor logging configurations',
                          ),
                        ),
                      ),
                      sensorLoggingEnabled: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description('Flag that sets sensor logging on or off'),
                        ),
                      ),
                      stateVersion: v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(0)),
                        v.description(
                          'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                        ),
                      ),
                      syncGeofences: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description('A boolean value that sets efficient geofencing on or off'),
                        ),
                      ),
                      wlanConfigurations: v.optional(
                        v.pipe(
                          v.pipe(
                            v.array(
                              v.strictObject({
                                password: v.optional(
                                  v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(63)),
                                    v.description(
                                      "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                                    ),
                                  ),
                                ),
                                securityMode: v.pipe(
                                  v.picklist(['none', 'wpa2psk']),
                                  v.description('Selected security mode'),
                                ),
                                ssid: v.pipe(
                                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
                                  v.description(
                                    'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                                  ),
                                ),
                                ssidIsHidden: v.optional(
                                  v.pipe(
                                    v.boolean(),
                                    v.description('Flag that informs if SSID is hidden'),
                                  ),
                                ),
                              }),
                            ),
                            v.minLength(0),
                            v.maxLength(10),
                          ),
                          v.description('An array of objects that holds wlan configurations'),
                        ),
                      ),
                      wlanConnectivityEnabled: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description('A boolean value that sets wlan connectivity on or off'),
                        ),
                      ),
                    }),
                    v.description('Contains device configuration settings.\n'),
                  ),
                  timestamp: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
                    v.description(
                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
                    ),
                  ),
                }),
              ),
              v.description('The desired shadow of the device.\n'),
            ),
            reported: v.pipe(
              v.partial(
                v.object({
                  payload: v.pipe(
                    v.object({}),
                    v.description('A free format JSON object.\nThe maximum size is 1000B.\n'),
                  ),
                  position: v.pipe(
                    v.object({
                      accuracy: v.pipe(
                        v.pipe(v.number(), v.minValue(0)),
                        v.description(
                          "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                        ),
                      ),
                      alt: v.optional(
                        v.pipe(
                          v.number(),
                          v.description(
                            'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                          ),
                        ),
                      ),
                      altaccuracy: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.minValue(0)),
                          v.description(
                            "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                          ),
                        ),
                      ),
                      confidence: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(50), v.maxValue(95)),
                          v.description(
                            'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                          ),
                        ),
                      ),
                      floor: v.optional(
                        v.pipe(
                          v.object({
                            id: v.pipe(v.string(), v.description('The building id')),
                            level: v.pipe(
                              v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                              v.description('The floor in the building in integer format'),
                            ),
                            name: v.pipe(v.string(), v.description('The building name')),
                          }),
                          v.description('The building where the measurements were taken'),
                        ),
                      ),
                      heading: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(359)),
                          v.description(
                            'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                          ),
                        ),
                      ),
                      lat: v.pipe(
                        v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                        v.description(
                          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                        ),
                      ),
                      lng: v.pipe(
                        v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                        v.description(
                          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                        ),
                      ),
                      satellitecount: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
                          v.description(
                            "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                          ),
                        ),
                      ),
                      speed: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0)),
                          v.description(
                            'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                          ),
                        ),
                      ),
                      timestamp: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
                          v.description('Timestamp of the position'),
                        ),
                      ),
                      type: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                          ),
                        ),
                      ),
                      wlancount: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(254)),
                          v.description(
                            "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                          ),
                        ),
                      ),
                    }),
                    v.description('The device location'),
                  ),
                  system: v.pipe(
                    v.partial(
                      v.object({
                        client: v.pipe(
                          v.partial(
                            v.object({
                              accelerometerSensorRange: v.pipe(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.number(),
                                      v.integer(),
                                      v.minValue(-1000),
                                      v.maxValue(1000),
                                    ),
                                  ),
                                  v.maxLength(5),
                                ),
                                v.description(
                                  'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                                ),
                              ),
                              diagnosticscode: v.pipe(
                                v.number(),
                                v.description('Device diagnostics code.'),
                              ),
                              diskquota: v.pipe(
                                v.pipe(v.number(), v.minValue(0)),
                                v.description('Available disk quota in kilobytes.'),
                              ),
                              firmware: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
                                v.description('Device firmware version information'),
                              ),
                              hasAccelerometerSensor: v.pipe(
                                v.boolean(),
                                v.description(
                                  'True if a device has a sensor to measure acceleration.',
                                ),
                              ),
                              hasAttachSensor: v.pipe(
                                v.boolean(),
                                v.description(
                                  'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                                ),
                              ),
                              hasHumiditySensor: v.pipe(
                                v.boolean(),
                                v.description('True if a device has a sensor to measure humidity.'),
                              ),
                              hasNoBattery: v.pipe(
                                v.boolean(),
                                v.description('False if a device has a battery.'),
                              ),
                              hasPressureSensor: v.pipe(
                                v.boolean(),
                                v.description('True if a device has a sensor to measure pressure.'),
                              ),
                              hasTamperSensor: v.pipe(
                                v.boolean(),
                                v.description(
                                  'True if a device has a sensor to detect if device is disassembled.',
                                ),
                              ),
                              hasTemperatureSensor: v.pipe(
                                v.boolean(),
                                v.description(
                                  'True if a device has a sensor to measure temperature.',
                                ),
                              ),
                              homenetwork: v.pipe(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.partial(
                                        v.object({
                                          mcc: v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(200),
                                              v.maxValue(999),
                                            ),
                                            v.description('Mobile Country Code'),
                                          ),
                                          mnc: v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(0),
                                              v.maxValue(999),
                                            ),
                                            v.description('Mobile Network Code'),
                                          ),
                                          nid: v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(0),
                                              v.maxValue(65535),
                                            ),
                                            v.description('Network Id, NID'),
                                          ),
                                          sid: v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(1),
                                              v.maxValue(32767),
                                            ),
                                            v.description('System Id, SID'),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                                      ),
                                    ),
                                  ),
                                  v.maxLength(2),
                                ),
                                v.description(
                                  'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                                ),
                              ),
                              manufacturer: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
                                v.description('Manufacturer of the device (hardware)'),
                              ),
                              model: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                                v.description('Model of the device (hardware)'),
                              ),
                              modules: v.pipe(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.partial(
                                        v.object({
                                          firmwareVersion: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.minCodePoints(3),
                                              v.maxCodePoints(60),
                                            ),
                                            v.description('Installed firmware version'),
                                          ),
                                          manufacturer: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.minCodePoints(2),
                                              v.maxCodePoints(50),
                                            ),
                                            v.description('Manufacturer name'),
                                          ),
                                          model: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.minCodePoints(1),
                                              v.maxCodePoints(50),
                                            ),
                                            v.description('Model or chip name'),
                                          ),
                                        }),
                                      ),
                                      v.description('Software information of an updateable chip.'),
                                    ),
                                  ),
                                  v.maxLength(10),
                                ),
                                v.description('Software information of all updateable chips.'),
                              ),
                              name: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
                                v.description('Name of the client software accessing the HERE API'),
                              ),
                              platform: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
                                v.description(
                                  'Software platform information of the device, for example operating system name and version.',
                                ),
                              ),
                              version: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(60)),
                                v.description(
                                  'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                                ),
                              ),
                            }),
                          ),
                          v.description('Information about the client device.\n'),
                          v.metadata({
                            examples: [
                              {
                                accelerometerSensorRange: [2],
                                diagnosticscode: 0,
                                diskquota: 256,
                                firmware: 'heroltexx...',
                                hasAccelerometerSensor: true,
                                hasAttachSensor: true,
                                hasHumiditySensor: true,
                                hasNoBattery: false,
                                hasPressureSensor: true,
                                hasTamperSensor: true,
                                hasTemperatureSensor: true,
                                homenetwork: [],
                                manufacturer: 'Samsung',
                                model: 'SM-G930F',
                                name: 'HERE Tracker',
                                platform: 'Android',
                                version: '1.6.1',
                              },
                            ],
                          }),
                        ),
                        computed: v.pipe(
                          v.partial(
                            v.object({
                              lastMovedTimestamp: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                ),
                              ),
                              moving: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                ),
                              ),
                              online: v.pipe(
                                v.boolean(),
                                v.description(
                                  "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                                ),
                              ),
                              outlier: v.pipe(
                                v.object({
                                  correctedPosition: v.optional(
                                    v.pipe(
                                      v.object({
                                        accuracy: v.pipe(
                                          v.pipe(v.number(), v.minValue(0)),
                                          v.description(
                                            "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                          ),
                                        ),
                                        lat: v.pipe(
                                          v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                                          v.description(
                                            'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                          ),
                                        ),
                                        lng: v.pipe(
                                          v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                                          v.description(
                                            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                          ),
                                        ),
                                        timestamp: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(2),
                                              v.maxValue(4102448400000),
                                            ),
                                            v.description(
                                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                            ),
                                          ),
                                        ),
                                      }),
                                      v.description(
                                        'HERE Tracking estimate of more correct position.',
                                      ),
                                    ),
                                  ),
                                  reason: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Reason why position was considered to be an outlier.',
                                    ),
                                  ),
                                }),
                                v.description(
                                  'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                                ),
                              ),
                            }),
                          ),
                          v.description(
                            'Values computed by HERE Tracking based on other data available.',
                          ),
                        ),
                        iccid: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(18), v.maxCodePoints(22)),
                          v.description('SIM card integrated circuit card identifier (ICCID)'),
                        ),
                        imsi: v.pipe(
                          v.pipe(v.string(), v.regex(/^[0-9]{1,15}$/)),
                          v.description("The IMSI of the device's SIM card.\n"),
                          v.metadata({ examples: ['123456789012345'] }),
                        ),
                        mode: v.pipe(
                          v.picklist(['unknown', 'normal', 'flight', 'transport', 'sleep']),
                          v.description(
                            "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                          ),
                        ),
                        phoneNumber: v.pipe(
                          v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/)),
                          v.description(
                            'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                          ),
                          v.metadata({ examples: ['+491234567890'] }),
                        ),
                        reportedSensorData: v.pipe(
                          v.partial(
                            v.object({
                              accelerationG: v.pipe(
                                v.pipe(v.number(), v.minValue(-100), v.maxValue(100)),
                                v.description('A g-force value of acceleration.'),
                              ),
                              batteryIsCharging: v.pipe(
                                v.boolean(),
                                v.description('True if device battery is charging.'),
                              ),
                              batteryLevel: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
                                v.description('A value of percentage battery level.'),
                              ),
                              deviceIsAttached: v.pipe(
                                v.boolean(),
                                v.description('True if device is attached to an object.'),
                              ),
                              deviceIsStationary: v.pipe(
                                v.boolean(),
                                v.description("True if device hasn't detected movement."),
                              ),
                              deviceIsTampered: v.pipe(
                                v.boolean(),
                                v.description('True if device is tampered.'),
                              ),
                              pressureHpa: v.pipe(
                                v.pipe(v.number(), v.minValue(300), v.maxValue(1500)),
                                v.description('A value of pressure in hectopascal.'),
                              ),
                              relativeHumidity: v.pipe(
                                v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                                v.description('A value of relative humidity in percent.'),
                              ),
                              temperatureC: v.pipe(
                                v.pipe(v.number(), v.minValue(-70), v.maxValue(100)),
                                v.description('A value of temperature in celcius.'),
                              ),
                              tiltDegree: v.pipe(
                                v.number(),
                                v.description('A value of tilt in degrees.'),
                              ),
                            }),
                          ),
                          v.description(
                            'The last known device sensor data reported by the device.\n',
                          ),
                        ),
                        stateVersion: v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0)),
                          v.description(
                            'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                    ),
                  ),
                  timestamp: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
                    v.description(
                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
                    ),
                  ),
                }),
              ),
              v.description(
                'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
              ),
            ),
          }),
        ),
        v.description('The data that Shadows persists for each device.\n'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShadowsV2TrackingId: t.procedure
    .input(
      v.object({
        appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
        ),
        desired: v.pipe(
          v.partial(
            v.strictObject({
              payload: v.pipe(
                v.object({}),
                v.description('A free format JSON object.\nThe maximum size is 1000B.\n'),
              ),
              system: v.pipe(
                v.partial(
                  v.strictObject({
                    detectOutliers: v.pipe(
                      v.boolean(),
                      v.description('A boolean value that sets outlier detection on or off'),
                    ),
                    disableTracking: v.pipe(
                      v.partial(
                        v.object({
                          periods: v.pipe(
                            v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    begin: v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(2),
                                        v.maxValue(4102448400000),
                                      ),
                                      v.description(
                                        'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                      ),
                                    ),
                                    end: v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(2),
                                        v.maxValue(4102448400000),
                                      ),
                                      v.description(
                                        'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                              v.minLength(0),
                              v.maxLength(1),
                            ),
                            v.description(
                              'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                            ),
                          ),
                          position: v.pipe(
                            v.union([
                              v.pipe(
                                v.literal('all'),
                                v.description(
                                  'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                                ),
                              ),
                              v.pipe(
                                v.array(
                                  v.pipe(
                                    v.picklist([
                                      'bt',
                                      'country',
                                      'gsm',
                                      'wcdma',
                                      'tdscdma',
                                      'lte',
                                      'cdma',
                                      'wlan',
                                      'gps',
                                    ]),
                                    v.description(
                                      'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                    ),
                                  ),
                                ),
                                v.minLength(1),
                              ),
                              v.pipe(
                                v.literal(''),
                                v.description(
                                  'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                                ),
                              ),
                            ]),
                            v.description('Define position methods to be disabled'),
                          ),
                          sensors: v.pipe(
                            v.union([
                              v.pipe(
                                v.literal('all'),
                                v.description(
                                  'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                                ),
                              ),
                              v.pipe(
                                v.array(
                                  v.pipe(
                                    v.picklist([
                                      'accelerationG',
                                      'deviceIsAttached',
                                      'deviceIsStationary',
                                      'batteryIsCharging',
                                      'batteryLevel',
                                      'pressureHpa',
                                      'relativeHumidity',
                                      'deviceIsTampered',
                                      'temperatureC',
                                      'tiltDegree',
                                    ]),
                                    v.description(
                                      'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                    ),
                                  ),
                                ),
                                v.minLength(1),
                              ),
                              v.pipe(
                                v.literal(''),
                                v.description(
                                  'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                                ),
                              ),
                            ]),
                            v.description('Define sensors to be disabled'),
                          ),
                        }),
                      ),
                      v.description(
                        'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                      ),
                    ),
                    rate: v.pipe(
                      v.partial(
                        v.object({
                          distanceM: v.pipe(
                            v.pipe(v.number(), v.minValue(0)),
                            v.description(
                              'Send an update if the device has moved farther than the specified distance in meters',
                            ),
                          ),
                          sampleMs: v.pipe(
                            v.pipe(v.number(), v.minValue(0)),
                            v.description('The rate at which to sample signals in milliseconds'),
                          ),
                          sendMs: v.pipe(
                            v.pipe(v.number(), v.minValue(0)),
                            v.description(
                              'The rate at which to send sample results in milliseconds',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'This can be used to specify the rates at which the device performs certain tasks.',
                      ),
                    ),
                    sensorLoggingConfigurations: v.pipe(
                      v.pipe(
                        v.array(
                          v.strictObject({
                            samplingFrequency: v.optional(
                              v.pipe(
                                v.pipe(v.number(), v.minValue(1)),
                                v.description(
                                  'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                                ),
                              ),
                            ),
                            type: v.pipe(
                              v.picklist([
                                'acceleration',
                                'pressure',
                                'temperature',
                                'humidity',
                                'gnss',
                              ]),
                              v.description('Type of single sensor logging configuration'),
                            ),
                          }),
                        ),
                        v.minLength(0),
                        v.maxLength(5),
                      ),
                      v.description('An array of objects that holds sensor logging configurations'),
                    ),
                    sensorLoggingEnabled: v.pipe(
                      v.boolean(),
                      v.description('Flag that sets sensor logging on or off'),
                    ),
                    syncGeofences: v.pipe(
                      v.boolean(),
                      v.description('A boolean value that sets efficient geofencing on or off'),
                    ),
                    wlanConfigurations: v.pipe(
                      v.pipe(
                        v.array(
                          v.strictObject({
                            password: v.optional(
                              v.pipe(
                                v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(63)),
                                v.description(
                                  "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                                ),
                              ),
                            ),
                            securityMode: v.pipe(
                              v.picklist(['none', 'wpa2psk']),
                              v.description('Selected security mode'),
                            ),
                            ssid: v.pipe(
                              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
                              v.description(
                                'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                              ),
                            ),
                            ssidIsHidden: v.optional(
                              v.pipe(
                                v.boolean(),
                                v.description('Flag that informs if SSID is hidden'),
                              ),
                            ),
                          }),
                        ),
                        v.minLength(0),
                        v.maxLength(10),
                      ),
                      v.description('An array of objects that holds wlan configurations'),
                    ),
                    wlanConnectivityEnabled: v.pipe(
                      v.boolean(),
                      v.description('A boolean value that sets wlan connectivity on or off'),
                    ),
                  }),
                ),
                v.description(
                  'Contains values for the device configuration. HERE Tracking uses these values\nfor various application flows.\n',
                ),
              ),
            }),
          ),
          v.description('The desired shadow of the device.\n'),
        ),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            desired: v.pipe(
              v.partial(
                v.object({
                  payload: v.pipe(
                    v.object({}),
                    v.description('A free format JSON object.\nThe maximum size is 1000B.\n'),
                  ),
                  system: v.pipe(
                    v.object({
                      detectOutliers: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description('A boolean value that sets outlier detection on or off'),
                        ),
                      ),
                      disableTracking: v.optional(
                        v.pipe(
                          v.partial(
                            v.object({
                              periods: v.pipe(
                                v.pipe(
                                  v.array(
                                    v.partial(
                                      v.object({
                                        begin: v.pipe(
                                          v.pipe(
                                            v.number(),
                                            v.integer(),
                                            v.minValue(2),
                                            v.maxValue(4102448400000),
                                          ),
                                          v.description(
                                            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                          ),
                                        ),
                                        end: v.pipe(
                                          v.pipe(
                                            v.number(),
                                            v.integer(),
                                            v.minValue(2),
                                            v.maxValue(4102448400000),
                                          ),
                                          v.description(
                                            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                          ),
                                        ),
                                      }),
                                    ),
                                  ),
                                  v.minLength(0),
                                  v.maxLength(1),
                                ),
                                v.description(
                                  'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                                ),
                              ),
                              position: v.pipe(
                                v.union([
                                  v.pipe(
                                    v.literal('all'),
                                    v.description(
                                      'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                                    ),
                                  ),
                                  v.pipe(
                                    v.array(
                                      v.pipe(
                                        v.picklist([
                                          'bt',
                                          'country',
                                          'gsm',
                                          'wcdma',
                                          'tdscdma',
                                          'lte',
                                          'cdma',
                                          'wlan',
                                          'gps',
                                        ]),
                                        v.description(
                                          'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                        ),
                                      ),
                                    ),
                                    v.minLength(1),
                                  ),
                                  v.pipe(
                                    v.literal(''),
                                    v.description(
                                      'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                                    ),
                                  ),
                                ]),
                                v.description('Define position methods to be disabled'),
                              ),
                              sensors: v.pipe(
                                v.union([
                                  v.pipe(
                                    v.literal('all'),
                                    v.description(
                                      'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                                    ),
                                  ),
                                  v.pipe(
                                    v.array(
                                      v.pipe(
                                        v.picklist([
                                          'accelerationG',
                                          'deviceIsAttached',
                                          'deviceIsStationary',
                                          'batteryIsCharging',
                                          'batteryLevel',
                                          'pressureHpa',
                                          'relativeHumidity',
                                          'deviceIsTampered',
                                          'temperatureC',
                                          'tiltDegree',
                                        ]),
                                        v.description(
                                          'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                        ),
                                      ),
                                    ),
                                    v.minLength(1),
                                  ),
                                  v.pipe(
                                    v.literal(''),
                                    v.description(
                                      'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                                    ),
                                  ),
                                ]),
                                v.description('Define sensors to be disabled'),
                              ),
                            }),
                          ),
                          v.description(
                            'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                          ),
                        ),
                      ),
                      lastModifiedGeofenceTimestamp: v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4102448400000)),
                        v.description(
                          "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                        ),
                      ),
                      rate: v.optional(
                        v.pipe(
                          v.partial(
                            v.object({
                              distanceM: v.pipe(
                                v.pipe(v.number(), v.minValue(0)),
                                v.description(
                                  'Send an update if the device has moved farther than the specified distance in meters',
                                ),
                              ),
                              sampleMs: v.pipe(
                                v.pipe(v.number(), v.minValue(0)),
                                v.description(
                                  'The rate at which to sample signals in milliseconds',
                                ),
                              ),
                              sendMs: v.pipe(
                                v.pipe(v.number(), v.minValue(0)),
                                v.description(
                                  'The rate at which to send sample results in milliseconds',
                                ),
                              ),
                            }),
                          ),
                          v.description(
                            'This can be used to specify the rates at which the device performs certain tasks.',
                          ),
                        ),
                      ),
                      sensorAlarmConfig: v.optional(
                        v.pipe(
                          v.object({
                            alertAccelerationGMax: v.optional(
                              v.pipe(
                                v.number(),
                                v.description(
                                  'An upper threshold value for acceleration in g-forces.',
                                ),
                              ),
                            ),
                            alertAccelerationGMin: v.optional(
                              v.pipe(
                                v.number(),
                                v.description(
                                  'A lower threshold value for acceleration in g-forces.',
                                ),
                              ),
                            ),
                            alertBatteryLevelPMax: v.optional(
                              v.pipe(
                                v.number(),
                                v.description(
                                  'An upper threshold value for battery level percentage.',
                                ),
                              ),
                            ),
                            alertBatteryLevelPMin: v.optional(
                              v.pipe(
                                v.number(),
                                v.description(
                                  'A lower threshold value for battery level percentage.',
                                ),
                              ),
                            ),
                            alertPressureHpaMax: v.optional(
                              v.pipe(
                                v.number(),
                                v.description(
                                  'An upper threshold value for pressure in hectopascals.',
                                ),
                              ),
                            ),
                            alertPressureHpaMin: v.optional(
                              v.pipe(
                                v.number(),
                                v.description(
                                  'A lower threshold value for pressure in hectopascals.',
                                ),
                              ),
                            ),
                            alertRelativeHumidityMax: v.optional(
                              v.pipe(
                                v.number(),
                                v.description(
                                  'An upper threshold value for relative humidity percentage.',
                                ),
                              ),
                            ),
                            alertRelativeHumidityMin: v.optional(
                              v.pipe(
                                v.number(),
                                v.description(
                                  'A lower threshold value for relative humidity percentage.',
                                ),
                              ),
                            ),
                            alertTemperatureCMax: v.optional(
                              v.pipe(
                                v.number(),
                                v.description(
                                  'An upper threshold value for temperature in degrees Celsius.',
                                ),
                              ),
                            ),
                            alertTemperatureCMin: v.optional(
                              v.pipe(
                                v.number(),
                                v.description(
                                  'A lower threshold value for temperature in degrees Celsius.',
                                ),
                              ),
                            ),
                            alertTiltDegreeMax: v.optional(
                              v.pipe(
                                v.number(),
                                v.description('An upper threshold value for tilt in degrees.'),
                              ),
                            ),
                            alertTiltDegreeMin: v.optional(
                              v.pipe(
                                v.number(),
                                v.description('A lower threshold value for tilt in degrees.'),
                              ),
                            ),
                            isAttachAlertEnabled: v.pipe(
                              v.optional(v.boolean(), false),
                              v.description('True if attach sensor alert in device is enabled.'),
                            ),
                            isTamperAlertEnabled: v.pipe(
                              v.optional(v.boolean(), false),
                              v.description('True if tamper sensor alert in device is enabled.'),
                            ),
                          }),
                          v.description('The device sensors alarm configuration.\n'),
                        ),
                      ),
                      sensorLoggingConfigurations: v.optional(
                        v.pipe(
                          v.pipe(
                            v.array(
                              v.strictObject({
                                samplingFrequency: v.optional(
                                  v.pipe(
                                    v.pipe(v.number(), v.minValue(1)),
                                    v.description(
                                      'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                                    ),
                                  ),
                                ),
                                type: v.pipe(
                                  v.picklist([
                                    'acceleration',
                                    'pressure',
                                    'temperature',
                                    'humidity',
                                    'gnss',
                                  ]),
                                  v.description('Type of single sensor logging configuration'),
                                ),
                              }),
                            ),
                            v.minLength(0),
                            v.maxLength(5),
                          ),
                          v.description(
                            'An array of objects that holds sensor logging configurations',
                          ),
                        ),
                      ),
                      sensorLoggingEnabled: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description('Flag that sets sensor logging on or off'),
                        ),
                      ),
                      stateVersion: v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(0)),
                        v.description(
                          'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                        ),
                      ),
                      syncGeofences: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description('A boolean value that sets efficient geofencing on or off'),
                        ),
                      ),
                      wlanConfigurations: v.optional(
                        v.pipe(
                          v.pipe(
                            v.array(
                              v.strictObject({
                                password: v.optional(
                                  v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(63)),
                                    v.description(
                                      "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                                    ),
                                  ),
                                ),
                                securityMode: v.pipe(
                                  v.picklist(['none', 'wpa2psk']),
                                  v.description('Selected security mode'),
                                ),
                                ssid: v.pipe(
                                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
                                  v.description(
                                    'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                                  ),
                                ),
                                ssidIsHidden: v.optional(
                                  v.pipe(
                                    v.boolean(),
                                    v.description('Flag that informs if SSID is hidden'),
                                  ),
                                ),
                              }),
                            ),
                            v.minLength(0),
                            v.maxLength(10),
                          ),
                          v.description('An array of objects that holds wlan configurations'),
                        ),
                      ),
                      wlanConnectivityEnabled: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description('A boolean value that sets wlan connectivity on or off'),
                        ),
                      ),
                    }),
                    v.description('Contains device configuration settings.\n'),
                  ),
                  timestamp: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
                    v.description(
                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
                    ),
                  ),
                }),
              ),
              v.description('The desired shadow of the device.\n'),
            ),
            reported: v.pipe(
              v.partial(
                v.object({
                  payload: v.pipe(
                    v.object({}),
                    v.description('A free format JSON object.\nThe maximum size is 1000B.\n'),
                  ),
                  position: v.pipe(
                    v.object({
                      accuracy: v.pipe(
                        v.pipe(v.number(), v.minValue(0)),
                        v.description(
                          "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                        ),
                      ),
                      alt: v.optional(
                        v.pipe(
                          v.number(),
                          v.description(
                            'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                          ),
                        ),
                      ),
                      altaccuracy: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.minValue(0)),
                          v.description(
                            "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                          ),
                        ),
                      ),
                      confidence: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(50), v.maxValue(95)),
                          v.description(
                            'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                          ),
                        ),
                      ),
                      floor: v.optional(
                        v.pipe(
                          v.object({
                            id: v.pipe(v.string(), v.description('The building id')),
                            level: v.pipe(
                              v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                              v.description('The floor in the building in integer format'),
                            ),
                            name: v.pipe(v.string(), v.description('The building name')),
                          }),
                          v.description('The building where the measurements were taken'),
                        ),
                      ),
                      heading: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(359)),
                          v.description(
                            'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                          ),
                        ),
                      ),
                      lat: v.pipe(
                        v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                        v.description(
                          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                        ),
                      ),
                      lng: v.pipe(
                        v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                        v.description(
                          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                        ),
                      ),
                      satellitecount: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
                          v.description(
                            "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                          ),
                        ),
                      ),
                      speed: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0)),
                          v.description(
                            'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                          ),
                        ),
                      ),
                      timestamp: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
                          v.description('Timestamp of the position'),
                        ),
                      ),
                      type: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                          ),
                        ),
                      ),
                      wlancount: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(254)),
                          v.description(
                            "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                          ),
                        ),
                      ),
                    }),
                    v.description('The device location'),
                  ),
                  system: v.pipe(
                    v.partial(
                      v.object({
                        client: v.pipe(
                          v.partial(
                            v.object({
                              accelerometerSensorRange: v.pipe(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.number(),
                                      v.integer(),
                                      v.minValue(-1000),
                                      v.maxValue(1000),
                                    ),
                                  ),
                                  v.maxLength(5),
                                ),
                                v.description(
                                  'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                                ),
                              ),
                              diagnosticscode: v.pipe(
                                v.number(),
                                v.description('Device diagnostics code.'),
                              ),
                              diskquota: v.pipe(
                                v.pipe(v.number(), v.minValue(0)),
                                v.description('Available disk quota in kilobytes.'),
                              ),
                              firmware: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
                                v.description('Device firmware version information'),
                              ),
                              hasAccelerometerSensor: v.pipe(
                                v.boolean(),
                                v.description(
                                  'True if a device has a sensor to measure acceleration.',
                                ),
                              ),
                              hasAttachSensor: v.pipe(
                                v.boolean(),
                                v.description(
                                  'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                                ),
                              ),
                              hasHumiditySensor: v.pipe(
                                v.boolean(),
                                v.description('True if a device has a sensor to measure humidity.'),
                              ),
                              hasNoBattery: v.pipe(
                                v.boolean(),
                                v.description('False if a device has a battery.'),
                              ),
                              hasPressureSensor: v.pipe(
                                v.boolean(),
                                v.description('True if a device has a sensor to measure pressure.'),
                              ),
                              hasTamperSensor: v.pipe(
                                v.boolean(),
                                v.description(
                                  'True if a device has a sensor to detect if device is disassembled.',
                                ),
                              ),
                              hasTemperatureSensor: v.pipe(
                                v.boolean(),
                                v.description(
                                  'True if a device has a sensor to measure temperature.',
                                ),
                              ),
                              homenetwork: v.pipe(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.partial(
                                        v.object({
                                          mcc: v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(200),
                                              v.maxValue(999),
                                            ),
                                            v.description('Mobile Country Code'),
                                          ),
                                          mnc: v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(0),
                                              v.maxValue(999),
                                            ),
                                            v.description('Mobile Network Code'),
                                          ),
                                          nid: v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(0),
                                              v.maxValue(65535),
                                            ),
                                            v.description('Network Id, NID'),
                                          ),
                                          sid: v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(1),
                                              v.maxValue(32767),
                                            ),
                                            v.description('System Id, SID'),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                                      ),
                                    ),
                                  ),
                                  v.maxLength(2),
                                ),
                                v.description(
                                  'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                                ),
                              ),
                              manufacturer: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
                                v.description('Manufacturer of the device (hardware)'),
                              ),
                              model: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                                v.description('Model of the device (hardware)'),
                              ),
                              modules: v.pipe(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.partial(
                                        v.object({
                                          firmwareVersion: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.minCodePoints(3),
                                              v.maxCodePoints(60),
                                            ),
                                            v.description('Installed firmware version'),
                                          ),
                                          manufacturer: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.minCodePoints(2),
                                              v.maxCodePoints(50),
                                            ),
                                            v.description('Manufacturer name'),
                                          ),
                                          model: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.minCodePoints(1),
                                              v.maxCodePoints(50),
                                            ),
                                            v.description('Model or chip name'),
                                          ),
                                        }),
                                      ),
                                      v.description('Software information of an updateable chip.'),
                                    ),
                                  ),
                                  v.maxLength(10),
                                ),
                                v.description('Software information of all updateable chips.'),
                              ),
                              name: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
                                v.description('Name of the client software accessing the HERE API'),
                              ),
                              platform: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
                                v.description(
                                  'Software platform information of the device, for example operating system name and version.',
                                ),
                              ),
                              version: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(60)),
                                v.description(
                                  'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                                ),
                              ),
                            }),
                          ),
                          v.description('Information about the client device.\n'),
                          v.metadata({
                            examples: [
                              {
                                accelerometerSensorRange: [2],
                                diagnosticscode: 0,
                                diskquota: 256,
                                firmware: 'heroltexx...',
                                hasAccelerometerSensor: true,
                                hasAttachSensor: true,
                                hasHumiditySensor: true,
                                hasNoBattery: false,
                                hasPressureSensor: true,
                                hasTamperSensor: true,
                                hasTemperatureSensor: true,
                                homenetwork: [],
                                manufacturer: 'Samsung',
                                model: 'SM-G930F',
                                name: 'HERE Tracker',
                                platform: 'Android',
                                version: '1.6.1',
                              },
                            ],
                          }),
                        ),
                        computed: v.pipe(
                          v.partial(
                            v.object({
                              lastMovedTimestamp: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                ),
                              ),
                              moving: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                ),
                              ),
                              online: v.pipe(
                                v.boolean(),
                                v.description(
                                  "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                                ),
                              ),
                              outlier: v.pipe(
                                v.object({
                                  correctedPosition: v.optional(
                                    v.pipe(
                                      v.object({
                                        accuracy: v.pipe(
                                          v.pipe(v.number(), v.minValue(0)),
                                          v.description(
                                            "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                          ),
                                        ),
                                        lat: v.pipe(
                                          v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                                          v.description(
                                            'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                          ),
                                        ),
                                        lng: v.pipe(
                                          v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                                          v.description(
                                            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                          ),
                                        ),
                                        timestamp: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(2),
                                              v.maxValue(4102448400000),
                                            ),
                                            v.description(
                                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                            ),
                                          ),
                                        ),
                                      }),
                                      v.description(
                                        'HERE Tracking estimate of more correct position.',
                                      ),
                                    ),
                                  ),
                                  reason: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Reason why position was considered to be an outlier.',
                                    ),
                                  ),
                                }),
                                v.description(
                                  'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                                ),
                              ),
                            }),
                          ),
                          v.description(
                            'Values computed by HERE Tracking based on other data available.',
                          ),
                        ),
                        iccid: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(18), v.maxCodePoints(22)),
                          v.description('SIM card integrated circuit card identifier (ICCID)'),
                        ),
                        imsi: v.pipe(
                          v.pipe(v.string(), v.regex(/^[0-9]{1,15}$/)),
                          v.description("The IMSI of the device's SIM card.\n"),
                          v.metadata({ examples: ['123456789012345'] }),
                        ),
                        mode: v.pipe(
                          v.picklist(['unknown', 'normal', 'flight', 'transport', 'sleep']),
                          v.description(
                            "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                          ),
                        ),
                        phoneNumber: v.pipe(
                          v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/)),
                          v.description(
                            'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                          ),
                          v.metadata({ examples: ['+491234567890'] }),
                        ),
                        reportedSensorData: v.pipe(
                          v.partial(
                            v.object({
                              accelerationG: v.pipe(
                                v.pipe(v.number(), v.minValue(-100), v.maxValue(100)),
                                v.description('A g-force value of acceleration.'),
                              ),
                              batteryIsCharging: v.pipe(
                                v.boolean(),
                                v.description('True if device battery is charging.'),
                              ),
                              batteryLevel: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
                                v.description('A value of percentage battery level.'),
                              ),
                              deviceIsAttached: v.pipe(
                                v.boolean(),
                                v.description('True if device is attached to an object.'),
                              ),
                              deviceIsStationary: v.pipe(
                                v.boolean(),
                                v.description("True if device hasn't detected movement."),
                              ),
                              deviceIsTampered: v.pipe(
                                v.boolean(),
                                v.description('True if device is tampered.'),
                              ),
                              pressureHpa: v.pipe(
                                v.pipe(v.number(), v.minValue(300), v.maxValue(1500)),
                                v.description('A value of pressure in hectopascal.'),
                              ),
                              relativeHumidity: v.pipe(
                                v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                                v.description('A value of relative humidity in percent.'),
                              ),
                              temperatureC: v.pipe(
                                v.pipe(v.number(), v.minValue(-70), v.maxValue(100)),
                                v.description('A value of temperature in celcius.'),
                              ),
                              tiltDegree: v.pipe(
                                v.number(),
                                v.description('A value of tilt in degrees.'),
                              ),
                            }),
                          ),
                          v.description(
                            'The last known device sensor data reported by the device.\n',
                          ),
                        ),
                        stateVersion: v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0)),
                          v.description(
                            'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                    ),
                  ),
                  timestamp: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
                    v.description(
                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
                    ),
                  ),
                }),
              ),
              v.description(
                'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
              ),
            ),
          }),
        ),
        v.description('The data that Shadows persists for each device.\n'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShadowsV2TrackingId: t.procedure
    .input(
      v.object({
        appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
        ),
        desired: v.optional(v.boolean(), true),
        reported: v.optional(v.boolean(), true),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShadowsV2TrackingIdState: t.procedure
    .input(
      v.object({
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        ),
        appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
        state: v.picklist(['desired', 'reported']),
      }),
    )
    .output(
      v.union([
        v.pipe(
          v.partial(
            v.object({
              payload: v.pipe(
                v.object({}),
                v.description('A free format JSON object.\nThe maximum size is 1000B.\n'),
              ),
              system: v.pipe(
                v.object({
                  detectOutliers: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('A boolean value that sets outlier detection on or off'),
                    ),
                  ),
                  disableTracking: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          periods: v.pipe(
                            v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    begin: v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(2),
                                        v.maxValue(4102448400000),
                                      ),
                                      v.description(
                                        'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                      ),
                                    ),
                                    end: v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(2),
                                        v.maxValue(4102448400000),
                                      ),
                                      v.description(
                                        'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                              v.minLength(0),
                              v.maxLength(1),
                            ),
                            v.description(
                              'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                            ),
                          ),
                          position: v.pipe(
                            v.union([
                              v.pipe(
                                v.literal('all'),
                                v.description(
                                  'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                                ),
                              ),
                              v.pipe(
                                v.array(
                                  v.pipe(
                                    v.picklist([
                                      'bt',
                                      'country',
                                      'gsm',
                                      'wcdma',
                                      'tdscdma',
                                      'lte',
                                      'cdma',
                                      'wlan',
                                      'gps',
                                    ]),
                                    v.description(
                                      'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                    ),
                                  ),
                                ),
                                v.minLength(1),
                              ),
                              v.pipe(
                                v.literal(''),
                                v.description(
                                  'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                                ),
                              ),
                            ]),
                            v.description('Define position methods to be disabled'),
                          ),
                          sensors: v.pipe(
                            v.union([
                              v.pipe(
                                v.literal('all'),
                                v.description(
                                  'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                                ),
                              ),
                              v.pipe(
                                v.array(
                                  v.pipe(
                                    v.picklist([
                                      'accelerationG',
                                      'deviceIsAttached',
                                      'deviceIsStationary',
                                      'batteryIsCharging',
                                      'batteryLevel',
                                      'pressureHpa',
                                      'relativeHumidity',
                                      'deviceIsTampered',
                                      'temperatureC',
                                      'tiltDegree',
                                    ]),
                                    v.description(
                                      'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                    ),
                                  ),
                                ),
                                v.minLength(1),
                              ),
                              v.pipe(
                                v.literal(''),
                                v.description(
                                  'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                                ),
                              ),
                            ]),
                            v.description('Define sensors to be disabled'),
                          ),
                        }),
                      ),
                      v.description(
                        'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                      ),
                    ),
                  ),
                  lastModifiedGeofenceTimestamp: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4102448400000)),
                    v.description(
                      "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                    ),
                  ),
                  rate: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          distanceM: v.pipe(
                            v.pipe(v.number(), v.minValue(0)),
                            v.description(
                              'Send an update if the device has moved farther than the specified distance in meters',
                            ),
                          ),
                          sampleMs: v.pipe(
                            v.pipe(v.number(), v.minValue(0)),
                            v.description('The rate at which to sample signals in milliseconds'),
                          ),
                          sendMs: v.pipe(
                            v.pipe(v.number(), v.minValue(0)),
                            v.description(
                              'The rate at which to send sample results in milliseconds',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'This can be used to specify the rates at which the device performs certain tasks.',
                      ),
                    ),
                  ),
                  sensorAlarmConfig: v.optional(
                    v.pipe(
                      v.object({
                        alertAccelerationGMax: v.optional(
                          v.pipe(
                            v.number(),
                            v.description('An upper threshold value for acceleration in g-forces.'),
                          ),
                        ),
                        alertAccelerationGMin: v.optional(
                          v.pipe(
                            v.number(),
                            v.description('A lower threshold value for acceleration in g-forces.'),
                          ),
                        ),
                        alertBatteryLevelPMax: v.optional(
                          v.pipe(
                            v.number(),
                            v.description('An upper threshold value for battery level percentage.'),
                          ),
                        ),
                        alertBatteryLevelPMin: v.optional(
                          v.pipe(
                            v.number(),
                            v.description('A lower threshold value for battery level percentage.'),
                          ),
                        ),
                        alertPressureHpaMax: v.optional(
                          v.pipe(
                            v.number(),
                            v.description('An upper threshold value for pressure in hectopascals.'),
                          ),
                        ),
                        alertPressureHpaMin: v.optional(
                          v.pipe(
                            v.number(),
                            v.description('A lower threshold value for pressure in hectopascals.'),
                          ),
                        ),
                        alertRelativeHumidityMax: v.optional(
                          v.pipe(
                            v.number(),
                            v.description(
                              'An upper threshold value for relative humidity percentage.',
                            ),
                          ),
                        ),
                        alertRelativeHumidityMin: v.optional(
                          v.pipe(
                            v.number(),
                            v.description(
                              'A lower threshold value for relative humidity percentage.',
                            ),
                          ),
                        ),
                        alertTemperatureCMax: v.optional(
                          v.pipe(
                            v.number(),
                            v.description(
                              'An upper threshold value for temperature in degrees Celsius.',
                            ),
                          ),
                        ),
                        alertTemperatureCMin: v.optional(
                          v.pipe(
                            v.number(),
                            v.description(
                              'A lower threshold value for temperature in degrees Celsius.',
                            ),
                          ),
                        ),
                        alertTiltDegreeMax: v.optional(
                          v.pipe(
                            v.number(),
                            v.description('An upper threshold value for tilt in degrees.'),
                          ),
                        ),
                        alertTiltDegreeMin: v.optional(
                          v.pipe(
                            v.number(),
                            v.description('A lower threshold value for tilt in degrees.'),
                          ),
                        ),
                        isAttachAlertEnabled: v.pipe(
                          v.optional(v.boolean(), false),
                          v.description('True if attach sensor alert in device is enabled.'),
                        ),
                        isTamperAlertEnabled: v.pipe(
                          v.optional(v.boolean(), false),
                          v.description('True if tamper sensor alert in device is enabled.'),
                        ),
                      }),
                      v.description('The device sensors alarm configuration.\n'),
                    ),
                  ),
                  sensorLoggingConfigurations: v.optional(
                    v.pipe(
                      v.pipe(
                        v.array(
                          v.strictObject({
                            samplingFrequency: v.optional(
                              v.pipe(
                                v.pipe(v.number(), v.minValue(1)),
                                v.description(
                                  'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                                ),
                              ),
                            ),
                            type: v.pipe(
                              v.picklist([
                                'acceleration',
                                'pressure',
                                'temperature',
                                'humidity',
                                'gnss',
                              ]),
                              v.description('Type of single sensor logging configuration'),
                            ),
                          }),
                        ),
                        v.minLength(0),
                        v.maxLength(5),
                      ),
                      v.description('An array of objects that holds sensor logging configurations'),
                    ),
                  ),
                  sensorLoggingEnabled: v.optional(
                    v.pipe(v.boolean(), v.description('Flag that sets sensor logging on or off')),
                  ),
                  stateVersion: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(0)),
                    v.description(
                      'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                    ),
                  ),
                  syncGeofences: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('A boolean value that sets efficient geofencing on or off'),
                    ),
                  ),
                  wlanConfigurations: v.optional(
                    v.pipe(
                      v.pipe(
                        v.array(
                          v.strictObject({
                            password: v.optional(
                              v.pipe(
                                v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(63)),
                                v.description(
                                  "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                                ),
                              ),
                            ),
                            securityMode: v.pipe(
                              v.picklist(['none', 'wpa2psk']),
                              v.description('Selected security mode'),
                            ),
                            ssid: v.pipe(
                              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
                              v.description(
                                'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                              ),
                            ),
                            ssidIsHidden: v.optional(
                              v.pipe(
                                v.boolean(),
                                v.description('Flag that informs if SSID is hidden'),
                              ),
                            ),
                          }),
                        ),
                        v.minLength(0),
                        v.maxLength(10),
                      ),
                      v.description('An array of objects that holds wlan configurations'),
                    ),
                  ),
                  wlanConnectivityEnabled: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('A boolean value that sets wlan connectivity on or off'),
                    ),
                  ),
                }),
                v.description('Contains device configuration settings.\n'),
              ),
              timestamp: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
                v.description(
                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
                ),
              ),
            }),
          ),
          v.description('The desired shadow of the device.\n'),
        ),
        v.pipe(
          v.partial(
            v.object({
              payload: v.pipe(
                v.object({}),
                v.description('A free format JSON object.\nThe maximum size is 1000B.\n'),
              ),
              position: v.pipe(
                v.object({
                  accuracy: v.pipe(
                    v.pipe(v.number(), v.minValue(0)),
                    v.description(
                      "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                    ),
                  ),
                  alt: v.optional(
                    v.pipe(
                      v.number(),
                      v.description(
                        'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                      ),
                    ),
                  ),
                  altaccuracy: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.minValue(0)),
                      v.description(
                        "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                      ),
                    ),
                  ),
                  confidence: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(50), v.maxValue(95)),
                      v.description(
                        'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                      ),
                    ),
                  ),
                  floor: v.optional(
                    v.pipe(
                      v.object({
                        id: v.pipe(v.string(), v.description('The building id')),
                        level: v.pipe(
                          v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                          v.description('The floor in the building in integer format'),
                        ),
                        name: v.pipe(v.string(), v.description('The building name')),
                      }),
                      v.description('The building where the measurements were taken'),
                    ),
                  ),
                  heading: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(359)),
                      v.description(
                        'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                      ),
                    ),
                  ),
                  lat: v.pipe(
                    v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                    v.description(
                      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                    ),
                  ),
                  lng: v.pipe(
                    v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                    v.description(
                      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                    ),
                  ),
                  satellitecount: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
                      v.description(
                        "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                      ),
                    ),
                  ),
                  speed: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(0)),
                      v.description(
                        'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                      ),
                    ),
                  ),
                  timestamp: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
                      v.description('Timestamp of the position'),
                    ),
                  ),
                  type: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                      ),
                    ),
                  ),
                  wlancount: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(254)),
                      v.description(
                        "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                      ),
                    ),
                  ),
                }),
                v.description('The device location'),
              ),
              system: v.pipe(
                v.partial(
                  v.object({
                    client: v.pipe(
                      v.partial(
                        v.object({
                          accelerometerSensorRange: v.pipe(
                            v.pipe(
                              v.array(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(-1000),
                                  v.maxValue(1000),
                                ),
                              ),
                              v.maxLength(5),
                            ),
                            v.description(
                              'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                            ),
                          ),
                          diagnosticscode: v.pipe(
                            v.number(),
                            v.description('Device diagnostics code.'),
                          ),
                          diskquota: v.pipe(
                            v.pipe(v.number(), v.minValue(0)),
                            v.description('Available disk quota in kilobytes.'),
                          ),
                          firmware: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
                            v.description('Device firmware version information'),
                          ),
                          hasAccelerometerSensor: v.pipe(
                            v.boolean(),
                            v.description('True if a device has a sensor to measure acceleration.'),
                          ),
                          hasAttachSensor: v.pipe(
                            v.boolean(),
                            v.description(
                              'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                            ),
                          ),
                          hasHumiditySensor: v.pipe(
                            v.boolean(),
                            v.description('True if a device has a sensor to measure humidity.'),
                          ),
                          hasNoBattery: v.pipe(
                            v.boolean(),
                            v.description('False if a device has a battery.'),
                          ),
                          hasPressureSensor: v.pipe(
                            v.boolean(),
                            v.description('True if a device has a sensor to measure pressure.'),
                          ),
                          hasTamperSensor: v.pipe(
                            v.boolean(),
                            v.description(
                              'True if a device has a sensor to detect if device is disassembled.',
                            ),
                          ),
                          hasTemperatureSensor: v.pipe(
                            v.boolean(),
                            v.description('True if a device has a sensor to measure temperature.'),
                          ),
                          homenetwork: v.pipe(
                            v.pipe(
                              v.array(
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      mcc: v.pipe(
                                        v.pipe(
                                          v.number(),
                                          v.integer(),
                                          v.minValue(200),
                                          v.maxValue(999),
                                        ),
                                        v.description('Mobile Country Code'),
                                      ),
                                      mnc: v.pipe(
                                        v.pipe(
                                          v.number(),
                                          v.integer(),
                                          v.minValue(0),
                                          v.maxValue(999),
                                        ),
                                        v.description('Mobile Network Code'),
                                      ),
                                      nid: v.pipe(
                                        v.pipe(
                                          v.number(),
                                          v.integer(),
                                          v.minValue(0),
                                          v.maxValue(65535),
                                        ),
                                        v.description('Network Id, NID'),
                                      ),
                                      sid: v.pipe(
                                        v.pipe(
                                          v.number(),
                                          v.integer(),
                                          v.minValue(1),
                                          v.maxValue(32767),
                                        ),
                                        v.description('System Id, SID'),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                                  ),
                                ),
                              ),
                              v.maxLength(2),
                            ),
                            v.description(
                              'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                            ),
                          ),
                          manufacturer: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
                            v.description('Manufacturer of the device (hardware)'),
                          ),
                          model: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                            v.description('Model of the device (hardware)'),
                          ),
                          modules: v.pipe(
                            v.pipe(
                              v.array(
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      firmwareVersion: v.pipe(
                                        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(60)),
                                        v.description('Installed firmware version'),
                                      ),
                                      manufacturer: v.pipe(
                                        v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
                                        v.description('Manufacturer name'),
                                      ),
                                      model: v.pipe(
                                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                                        v.description('Model or chip name'),
                                      ),
                                    }),
                                  ),
                                  v.description('Software information of an updateable chip.'),
                                ),
                              ),
                              v.maxLength(10),
                            ),
                            v.description('Software information of all updateable chips.'),
                          ),
                          name: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
                            v.description('Name of the client software accessing the HERE API'),
                          ),
                          platform: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
                            v.description(
                              'Software platform information of the device, for example operating system name and version.',
                            ),
                          ),
                          version: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(60)),
                            v.description(
                              'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Information about the client device.\n'),
                      v.metadata({
                        examples: [
                          {
                            accelerometerSensorRange: [2],
                            diagnosticscode: 0,
                            diskquota: 256,
                            firmware: 'heroltexx...',
                            hasAccelerometerSensor: true,
                            hasAttachSensor: true,
                            hasHumiditySensor: true,
                            hasNoBattery: false,
                            hasPressureSensor: true,
                            hasTamperSensor: true,
                            hasTemperatureSensor: true,
                            homenetwork: [],
                            manufacturer: 'Samsung',
                            model: 'SM-G930F',
                            name: 'HERE Tracker',
                            platform: 'Android',
                            version: '1.6.1',
                          },
                        ],
                      }),
                    ),
                    computed: v.pipe(
                      v.partial(
                        v.object({
                          lastMovedTimestamp: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                            ),
                          ),
                          moving: v.pipe(
                            v.boolean(),
                            v.description(
                              'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                            ),
                          ),
                          online: v.pipe(
                            v.boolean(),
                            v.description(
                              "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                            ),
                          ),
                          outlier: v.pipe(
                            v.object({
                              correctedPosition: v.optional(
                                v.pipe(
                                  v.object({
                                    accuracy: v.pipe(
                                      v.pipe(v.number(), v.minValue(0)),
                                      v.description(
                                        "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                      ),
                                    ),
                                    lat: v.pipe(
                                      v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                                      v.description(
                                        'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                      ),
                                    ),
                                    lng: v.pipe(
                                      v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                                      v.description(
                                        'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                      ),
                                    ),
                                    timestamp: v.optional(
                                      v.pipe(
                                        v.pipe(
                                          v.number(),
                                          v.integer(),
                                          v.minValue(2),
                                          v.maxValue(4102448400000),
                                        ),
                                        v.description(
                                          'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                        ),
                                      ),
                                    ),
                                  }),
                                  v.description('HERE Tracking estimate of more correct position.'),
                                ),
                              ),
                              reason: v.pipe(
                                v.string(),
                                v.description(
                                  'Reason why position was considered to be an outlier.',
                                ),
                              ),
                            }),
                            v.description(
                              'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Values computed by HERE Tracking based on other data available.',
                      ),
                    ),
                    iccid: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(18), v.maxCodePoints(22)),
                      v.description('SIM card integrated circuit card identifier (ICCID)'),
                    ),
                    imsi: v.pipe(
                      v.pipe(v.string(), v.regex(/^[0-9]{1,15}$/)),
                      v.description("The IMSI of the device's SIM card.\n"),
                      v.metadata({ examples: ['123456789012345'] }),
                    ),
                    mode: v.pipe(
                      v.picklist(['unknown', 'normal', 'flight', 'transport', 'sleep']),
                      v.description(
                        "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                      ),
                    ),
                    phoneNumber: v.pipe(
                      v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/)),
                      v.description(
                        'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                      ),
                      v.metadata({ examples: ['+491234567890'] }),
                    ),
                    reportedSensorData: v.pipe(
                      v.partial(
                        v.object({
                          accelerationG: v.pipe(
                            v.pipe(v.number(), v.minValue(-100), v.maxValue(100)),
                            v.description('A g-force value of acceleration.'),
                          ),
                          batteryIsCharging: v.pipe(
                            v.boolean(),
                            v.description('True if device battery is charging.'),
                          ),
                          batteryLevel: v.pipe(
                            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
                            v.description('A value of percentage battery level.'),
                          ),
                          deviceIsAttached: v.pipe(
                            v.boolean(),
                            v.description('True if device is attached to an object.'),
                          ),
                          deviceIsStationary: v.pipe(
                            v.boolean(),
                            v.description("True if device hasn't detected movement."),
                          ),
                          deviceIsTampered: v.pipe(
                            v.boolean(),
                            v.description('True if device is tampered.'),
                          ),
                          pressureHpa: v.pipe(
                            v.pipe(v.number(), v.minValue(300), v.maxValue(1500)),
                            v.description('A value of pressure in hectopascal.'),
                          ),
                          relativeHumidity: v.pipe(
                            v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                            v.description('A value of relative humidity in percent.'),
                          ),
                          temperatureC: v.pipe(
                            v.pipe(v.number(), v.minValue(-70), v.maxValue(100)),
                            v.description('A value of temperature in celcius.'),
                          ),
                          tiltDegree: v.pipe(
                            v.number(),
                            v.description('A value of tilt in degrees.'),
                          ),
                        }),
                      ),
                      v.description('The last known device sensor data reported by the device.\n'),
                    ),
                    stateVersion: v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(0)),
                      v.description(
                        'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                ),
              ),
              timestamp: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
                v.description(
                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
                ),
              ),
            }),
          ),
          v.description(
            'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
          ),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShadowsV2TrackingIdStateSelector: t.procedure
    .input(
      v.object({
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        ),
        appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
        state: v.picklist(['desired', 'reported']),
        selector: v.string(),
      }),
    )
    .output(v.union([v.object({}), v.array(v.any())]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShadowsV4: t.procedure
    .input(
      v.object({
        projectId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        ),
        pageToken: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(trackingId|reported.timestamp|desired.timestamp):(asc|desc)$/),
          ),
        ),
        bbox: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                v.description('Latitude and longitude of Northwest and Southeast corners.'),
              ),
            ),
            v.length(4),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        count: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
          v.description('Number of items returned in the response'),
        ),
        items: v.array(
          v.object({
            appId: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(8)),
                v.description(
                  'Virtual device application ID, only present when the device is virtual',
                ),
              ),
            ),
            externalId: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description(
                  'Virtual device external ID, only present when the device is virtual',
                ),
              ),
            ),
            shadow: v.object({
              desired: v.pipe(
                v.partial(
                  v.object({
                    payload: v.pipe(
                      v.object({}),
                      v.description('A free format JSON object.\nThe maximum size is 1000B.\n'),
                    ),
                    system: v.pipe(
                      v.object({
                        detectOutliers: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('A boolean value that sets outlier detection on or off'),
                          ),
                        ),
                        disableTracking: v.optional(
                          v.pipe(
                            v.partial(
                              v.object({
                                periods: v.pipe(
                                  v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          begin: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                              ),
                                            ),
                                            v.description(
                                              'Begin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                            ),
                                          ),
                                          end: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                              ),
                                            ),
                                            v.description(
                                              'End time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                            ),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.minLength(0),
                                    v.maxLength(1),
                                  ),
                                  v.description(
                                    'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                                  ),
                                ),
                                position: v.pipe(
                                  v.union([
                                    v.pipe(
                                      v.literal('all'),
                                      v.description(
                                        'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                                      ),
                                    ),
                                    v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.picklist([
                                            'bt',
                                            'country',
                                            'gsm',
                                            'wcdma',
                                            'tdscdma',
                                            'lte',
                                            'cdma',
                                            'wlan',
                                            'gps',
                                          ]),
                                          v.description(
                                            'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                          ),
                                        ),
                                      ),
                                      v.minLength(1),
                                    ),
                                    v.pipe(
                                      v.literal(''),
                                      v.description(
                                        'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                                      ),
                                    ),
                                  ]),
                                  v.description('Define position methods to be disabled'),
                                ),
                                sensors: v.pipe(
                                  v.union([
                                    v.pipe(
                                      v.literal('all'),
                                      v.description(
                                        'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                                      ),
                                    ),
                                    v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.picklist([
                                            'accelerationG',
                                            'deviceIsAttached',
                                            'deviceIsStationary',
                                            'batteryIsCharging',
                                            'batteryLevel',
                                            'pressureHpa',
                                            'relativeHumidity',
                                            'deviceIsTampered',
                                            'temperatureC',
                                            'tiltDegree',
                                          ]),
                                          v.description(
                                            'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                          ),
                                        ),
                                      ),
                                      v.minLength(1),
                                    ),
                                    v.pipe(
                                      v.literal(''),
                                      v.description(
                                        'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                                      ),
                                    ),
                                  ]),
                                  v.description('Define sensors to be disabled'),
                                ),
                              }),
                            ),
                            v.description(
                              'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                            ),
                          ),
                        ),
                        lastModifiedGeofenceTimestamp: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            "The time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                          ),
                        ),
                        rate: v.optional(
                          v.pipe(
                            v.partial(
                              v.object({
                                distanceM: v.pipe(
                                  v.pipe(v.number(), v.minValue(0)),
                                  v.description(
                                    'Send an update if the device has moved farther than the specified distance in meters',
                                  ),
                                ),
                                sampleMs: v.pipe(
                                  v.pipe(v.number(), v.minValue(0)),
                                  v.description(
                                    'The rate at which to sample signals in milliseconds',
                                  ),
                                ),
                                sendMs: v.pipe(
                                  v.pipe(v.number(), v.minValue(0)),
                                  v.description(
                                    'The rate at which to send sample results in milliseconds',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'This can be used to specify the rates at which the device performs certain tasks.',
                            ),
                          ),
                        ),
                        sensorAlarmConfig: v.optional(
                          v.pipe(
                            v.object({
                              alertAccelerationGMax: v.optional(
                                v.pipe(
                                  v.number(),
                                  v.description(
                                    'An upper threshold value for acceleration in g-forces.',
                                  ),
                                ),
                              ),
                              alertAccelerationGMin: v.optional(
                                v.pipe(
                                  v.number(),
                                  v.description(
                                    'A lower threshold value for acceleration in g-forces.',
                                  ),
                                ),
                              ),
                              alertBatteryLevelPMax: v.optional(
                                v.pipe(
                                  v.number(),
                                  v.description(
                                    'An upper threshold value for battery level percentage.',
                                  ),
                                ),
                              ),
                              alertBatteryLevelPMin: v.optional(
                                v.pipe(
                                  v.number(),
                                  v.description(
                                    'A lower threshold value for battery level percentage.',
                                  ),
                                ),
                              ),
                              alertPressureHpaMax: v.optional(
                                v.pipe(
                                  v.number(),
                                  v.description(
                                    'An upper threshold value for pressure in hectopascals.',
                                  ),
                                ),
                              ),
                              alertPressureHpaMin: v.optional(
                                v.pipe(
                                  v.number(),
                                  v.description(
                                    'A lower threshold value for pressure in hectopascals.',
                                  ),
                                ),
                              ),
                              alertRelativeHumidityMax: v.optional(
                                v.pipe(
                                  v.number(),
                                  v.description(
                                    'An upper threshold value for relative humidity percentage.',
                                  ),
                                ),
                              ),
                              alertRelativeHumidityMin: v.optional(
                                v.pipe(
                                  v.number(),
                                  v.description(
                                    'A lower threshold value for relative humidity percentage.',
                                  ),
                                ),
                              ),
                              alertTemperatureCMax: v.optional(
                                v.pipe(
                                  v.number(),
                                  v.description(
                                    'An upper threshold value for temperature in degrees Celsius.',
                                  ),
                                ),
                              ),
                              alertTemperatureCMin: v.optional(
                                v.pipe(
                                  v.number(),
                                  v.description(
                                    'A lower threshold value for temperature in degrees Celsius.',
                                  ),
                                ),
                              ),
                              alertTiltDegreeMax: v.optional(
                                v.pipe(
                                  v.number(),
                                  v.description('An upper threshold value for tilt in degrees.'),
                                ),
                              ),
                              alertTiltDegreeMin: v.optional(
                                v.pipe(
                                  v.number(),
                                  v.description('A lower threshold value for tilt in degrees.'),
                                ),
                              ),
                              isAttachAlertEnabled: v.pipe(
                                v.optional(v.boolean(), false),
                                v.description('True if attach sensor alert in device is enabled.'),
                              ),
                              isTamperAlertEnabled: v.pipe(
                                v.optional(v.boolean(), false),
                                v.description('True if tamper sensor alert in device is enabled.'),
                              ),
                            }),
                            v.description('The device sensors alarm configuration.\n'),
                          ),
                        ),
                        sensorLoggingConfigurations: v.optional(
                          v.pipe(
                            v.pipe(
                              v.array(
                                v.strictObject({
                                  samplingFrequency: v.optional(
                                    v.pipe(
                                      v.pipe(v.number(), v.minValue(1)),
                                      v.description(
                                        'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                                      ),
                                    ),
                                  ),
                                  type: v.pipe(
                                    v.picklist([
                                      'acceleration',
                                      'pressure',
                                      'temperature',
                                      'humidity',
                                      'gnss',
                                    ]),
                                    v.description('Type of single sensor logging configuration'),
                                  ),
                                }),
                              ),
                              v.minLength(0),
                              v.maxLength(5),
                            ),
                            v.description(
                              'An array of objects that holds sensor logging configurations',
                            ),
                          ),
                        ),
                        sensorLoggingEnabled: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Flag that sets sensor logging on or off'),
                          ),
                        ),
                        stateVersion: v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0)),
                          v.description(
                            'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                          ),
                        ),
                        syncGeofences: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'A boolean value that sets efficient geofencing on or off',
                            ),
                          ),
                        ),
                        wlanConfigurations: v.optional(
                          v.pipe(
                            v.pipe(
                              v.array(
                                v.strictObject({
                                  password: v.optional(
                                    v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(63)),
                                      v.description(
                                        "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                                      ),
                                    ),
                                  ),
                                  securityMode: v.pipe(
                                    v.picklist(['none', 'wpa2psk']),
                                    v.description('Selected security mode'),
                                  ),
                                  ssid: v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
                                    v.description(
                                      'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                                    ),
                                  ),
                                  ssidIsHidden: v.optional(
                                    v.pipe(
                                      v.boolean(),
                                      v.description('Flag that informs if SSID is hidden'),
                                    ),
                                  ),
                                }),
                              ),
                              v.minLength(0),
                              v.maxLength(10),
                            ),
                            v.description('An array of objects that holds wlan configurations'),
                          ),
                        ),
                        wlanConnectivityEnabled: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('A boolean value that sets wlan connectivity on or off'),
                          ),
                        ),
                      }),
                      v.description('Contains device configuration settings.\n'),
                    ),
                    timestamp: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('The time of the last update to the desired shadow.\n'),
                    ),
                  }),
                ),
                v.description('The desired shadow of the device.\n'),
              ),
              reported: v.pipe(
                v.partial(
                  v.object({
                    payload: v.pipe(
                      v.object({}),
                      v.description('A free format JSON object.\nThe maximum size is 1000B.\n'),
                    ),
                    position: v.pipe(
                      v.object({
                        accuracy: v.pipe(
                          v.pipe(v.number(), v.minValue(0)),
                          v.description(
                            "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                          ),
                        ),
                        alt: v.optional(
                          v.pipe(
                            v.number(),
                            v.description(
                              'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                            ),
                          ),
                        ),
                        altaccuracy: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.minValue(0)),
                            v.description(
                              "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                            ),
                          ),
                        ),
                        confidence: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.integer(), v.minValue(50), v.maxValue(95)),
                            v.description(
                              'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                            ),
                          ),
                        ),
                        floor: v.optional(
                          v.pipe(
                            v.object({
                              id: v.pipe(v.string(), v.description('The building id')),
                              level: v.pipe(
                                v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                                v.description('The floor in the building in integer format'),
                              ),
                              name: v.pipe(v.string(), v.description('The building name')),
                            }),
                            v.description('The building where the measurements were taken'),
                          ),
                        ),
                        heading: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(359)),
                            v.description(
                              'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                            ),
                          ),
                        ),
                        lat: v.pipe(
                          v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                          v.description(
                            'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                          ),
                        ),
                        lng: v.pipe(
                          v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                          v.description(
                            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                          ),
                        ),
                        satellitecount: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
                            v.description(
                              "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                            ),
                          ),
                        ),
                        speed: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.integer(), v.minValue(0)),
                            v.description(
                              'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                            ),
                          ),
                        ),
                        timestamp: v.optional(
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description('Timestamp of the position'),
                          ),
                        ),
                        type: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                            ),
                          ),
                        ),
                        wlancount: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(254)),
                            v.description(
                              "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                            ),
                          ),
                        ),
                      }),
                      v.description('The device location'),
                    ),
                    system: v.pipe(
                      v.partial(
                        v.object({
                          client: v.pipe(
                            v.partial(
                              v.object({
                                accelerometerSensorRange: v.pipe(
                                  v.pipe(
                                    v.array(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(-1000),
                                        v.maxValue(1000),
                                      ),
                                    ),
                                    v.maxLength(5),
                                  ),
                                  v.description(
                                    'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                                  ),
                                ),
                                diagnosticscode: v.pipe(
                                  v.number(),
                                  v.description('Device diagnostics code.'),
                                ),
                                diskquota: v.pipe(
                                  v.pipe(v.number(), v.minValue(0)),
                                  v.description('Available disk quota in kilobytes.'),
                                ),
                                firmware: v.pipe(
                                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
                                  v.description('Device firmware version information'),
                                ),
                                hasAccelerometerSensor: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'True if a device has a sensor to measure acceleration.',
                                  ),
                                ),
                                hasAttachSensor: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                                  ),
                                ),
                                hasHumiditySensor: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'True if a device has a sensor to measure humidity.',
                                  ),
                                ),
                                hasNoBattery: v.pipe(
                                  v.boolean(),
                                  v.description('False if a device has a battery.'),
                                ),
                                hasPressureSensor: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'True if a device has a sensor to measure pressure.',
                                  ),
                                ),
                                hasTamperSensor: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'True if a device has a sensor to detect if device is disassembled.',
                                  ),
                                ),
                                hasTemperatureSensor: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'True if a device has a sensor to measure temperature.',
                                  ),
                                ),
                                homenetwork: v.pipe(
                                  v.pipe(
                                    v.array(
                                      v.pipe(
                                        v.partial(
                                          v.object({
                                            mcc: v.pipe(
                                              v.pipe(
                                                v.number(),
                                                v.integer(),
                                                v.minValue(200),
                                                v.maxValue(999),
                                              ),
                                              v.description('Mobile Country Code'),
                                            ),
                                            mnc: v.pipe(
                                              v.pipe(
                                                v.number(),
                                                v.integer(),
                                                v.minValue(0),
                                                v.maxValue(999),
                                              ),
                                              v.description('Mobile Network Code'),
                                            ),
                                            nid: v.pipe(
                                              v.pipe(
                                                v.number(),
                                                v.integer(),
                                                v.minValue(0),
                                                v.maxValue(65535),
                                              ),
                                              v.description('Network Id, NID'),
                                            ),
                                            sid: v.pipe(
                                              v.pipe(
                                                v.number(),
                                                v.integer(),
                                                v.minValue(1),
                                                v.maxValue(32767),
                                              ),
                                              v.description('System Id, SID'),
                                            ),
                                          }),
                                        ),
                                        v.description(
                                          'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                                        ),
                                      ),
                                    ),
                                    v.maxLength(2),
                                  ),
                                  v.description(
                                    'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                                  ),
                                ),
                                manufacturer: v.pipe(
                                  v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
                                  v.description('Manufacturer of the device (hardware)'),
                                ),
                                model: v.pipe(
                                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                                  v.description('Model of the device (hardware)'),
                                ),
                                modules: v.pipe(
                                  v.pipe(
                                    v.array(
                                      v.pipe(
                                        v.partial(
                                          v.object({
                                            firmwareVersion: v.pipe(
                                              v.pipe(
                                                v.string(),
                                                v.minCodePoints(3),
                                                v.maxCodePoints(60),
                                              ),
                                              v.description('Installed firmware version'),
                                            ),
                                            manufacturer: v.pipe(
                                              v.pipe(
                                                v.string(),
                                                v.minCodePoints(2),
                                                v.maxCodePoints(50),
                                              ),
                                              v.description('Manufacturer name'),
                                            ),
                                            model: v.pipe(
                                              v.pipe(
                                                v.string(),
                                                v.minCodePoints(1),
                                                v.maxCodePoints(50),
                                              ),
                                              v.description('Model or chip name'),
                                            ),
                                          }),
                                        ),
                                        v.description(
                                          'Software information of an updateable chip.',
                                        ),
                                      ),
                                    ),
                                    v.maxLength(10),
                                  ),
                                  v.description('Software information of all updateable chips.'),
                                ),
                                name: v.pipe(
                                  v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
                                  v.description(
                                    'Name of the client software accessing the HERE API',
                                  ),
                                ),
                                platform: v.pipe(
                                  v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
                                  v.description(
                                    'Software platform information of the device, for example operating system name and version.',
                                  ),
                                ),
                                version: v.pipe(
                                  v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(60)),
                                  v.description(
                                    'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                                  ),
                                ),
                              }),
                            ),
                            v.description('Information about the client device.\n'),
                            v.metadata({
                              examples: [
                                {
                                  accelerometerSensorRange: [2],
                                  diagnosticscode: 0,
                                  diskquota: 256,
                                  firmware: 'heroltexx...',
                                  hasAccelerometerSensor: true,
                                  hasAttachSensor: true,
                                  hasHumiditySensor: true,
                                  hasNoBattery: false,
                                  hasPressureSensor: true,
                                  hasTamperSensor: true,
                                  hasTemperatureSensor: true,
                                  homenetwork: [],
                                  manufacturer: 'Samsung',
                                  model: 'SM-G930F',
                                  name: 'HERE Tracker',
                                  platform: 'Android',
                                  version: '1.6.1',
                                },
                              ],
                            }),
                          ),
                          computed: v.pipe(
                            v.partial(
                              v.object({
                                lastMovedTimestamp: v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ),
                                  v.description(
                                    'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                  ),
                                ),
                                moving: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                  ),
                                ),
                                online: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                                  ),
                                ),
                                outlier: v.pipe(
                                  v.object({
                                    correctedPosition: v.optional(
                                      v.pipe(
                                        v.object({
                                          accuracy: v.pipe(
                                            v.pipe(v.number(), v.minValue(0)),
                                            v.description(
                                              "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                            ),
                                          ),
                                          lat: v.pipe(
                                            v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                                            v.description(
                                              'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                            ),
                                          ),
                                          lng: v.pipe(
                                            v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                                            v.description(
                                              'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                            ),
                                          ),
                                          timestamp: v.optional(
                                            v.pipe(
                                              v.pipe(
                                                v.string(),
                                                v.regex(
                                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                                ),
                                              ),
                                              v.description('Timestamp for the corrected position'),
                                            ),
                                          ),
                                        }),
                                        v.description(
                                          'HERE Tracking estimate of more correct position.',
                                        ),
                                      ),
                                    ),
                                    reason: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Reason why position was considered to be an outlier.',
                                      ),
                                    ),
                                  }),
                                  v.description(
                                    'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'Values computed by HERE Tracking based on other data available.',
                            ),
                          ),
                          iccid: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(18), v.maxCodePoints(22)),
                            v.description('SIM card integrated circuit card identifier (ICCID)'),
                          ),
                          imsi: v.pipe(
                            v.pipe(v.string(), v.regex(/^[0-9]{1,15}$/)),
                            v.description("The IMSI of the device's SIM card.\n"),
                            v.metadata({ examples: ['123456789012345'] }),
                          ),
                          mode: v.pipe(
                            v.picklist(['unknown', 'normal', 'flight', 'transport', 'sleep']),
                            v.description(
                              "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                            ),
                          ),
                          phoneNumber: v.pipe(
                            v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/)),
                            v.description(
                              'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                            ),
                            v.metadata({ examples: ['+491234567890'] }),
                          ),
                          reportedSensorData: v.pipe(
                            v.partial(
                              v.object({
                                accelerationG: v.pipe(
                                  v.pipe(v.number(), v.minValue(-100), v.maxValue(100)),
                                  v.description('A g-force value of acceleration.'),
                                ),
                                batteryIsCharging: v.pipe(
                                  v.boolean(),
                                  v.description('True if device battery is charging.'),
                                ),
                                batteryLevel: v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
                                  v.description('A value of percentage battery level.'),
                                ),
                                deviceIsAttached: v.pipe(
                                  v.boolean(),
                                  v.description('True if device is attached to an object.'),
                                ),
                                deviceIsStationary: v.pipe(
                                  v.boolean(),
                                  v.description("True if device hasn't detected movement."),
                                ),
                                deviceIsTampered: v.pipe(
                                  v.boolean(),
                                  v.description('True if device is tampered.'),
                                ),
                                pressureHpa: v.pipe(
                                  v.pipe(v.number(), v.minValue(300), v.maxValue(1500)),
                                  v.description('A value of pressure in hectopascal.'),
                                ),
                                relativeHumidity: v.pipe(
                                  v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                                  v.description('A value of relative humidity in percent.'),
                                ),
                                temperatureC: v.pipe(
                                  v.pipe(v.number(), v.minValue(-70), v.maxValue(100)),
                                  v.description('A value of temperature in celcius.'),
                                ),
                                tiltDegree: v.pipe(
                                  v.number(),
                                  v.description('A value of tilt in degrees.'),
                                ),
                              }),
                            ),
                            v.description(
                              'The last known device sensor data reported by the device.\n',
                            ),
                          ),
                          stateVersion: v.pipe(
                            v.pipe(v.number(), v.integer(), v.minValue(0)),
                            v.description(
                              'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                      ),
                    ),
                    timestamp: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('This describes when the reported measurements were taken.\n'),
                    ),
                  }),
                ),
                v.description(
                  'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
                ),
              ),
            }),
            trackingId: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description(
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                ),
              ),
            ),
          }),
        ),
        limit: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          v.description('Maximum number of items as specified in request'),
        ),
        nextPageToken: v.optional(
          v.pipe(v.string(), v.description('Token to fetch the next page (if exists)')),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
