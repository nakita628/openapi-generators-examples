import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const shadowsRouter = t.router({
  postShadowsV2Batch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
          appId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ),
          ),
          body: Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            }),
          )
            .check(Schema.isMinLength(1), Schema.isMaxLength(100))
            .annotate({
              description: 'An array of trackingIds of devices',
              jsonSchemaExamples: [
                [
                  'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
                  'HERE-b0146d7b-2e46-4cee-bc71-6da03ba2da85',
                ],
              ],
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            appId: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ).annotate({
                description:
                  'Virtual device application ID, only present when the device is virtual',
              }),
            ),
            body: Schema.Struct({
              desired: Schema.Struct({
                payload: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
                  }),
                ),
                system: Schema.Struct({
                  detectOutliers: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'A boolean value that sets outlier detection on or off',
                    }),
                  ),
                  disableTracking: Schema.optionalKey(
                    Schema.Struct({
                      periods: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            begin: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(2),
                                Schema.isLessThanOrEqualTo(4102448400000),
                              ).annotate({
                                description:
                                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                              }),
                            ),
                            end: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(2),
                                Schema.isLessThanOrEqualTo(4102448400000),
                              ).annotate({
                                description:
                                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                              }),
                            ),
                          }),
                        )
                          .check(Schema.isMinLength(0), Schema.isMaxLength(1))
                          .annotate({
                            description:
                              'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                          }),
                      ),
                      position: Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal('all').annotate({
                            description:
                              'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                          }),
                          Schema.Array(
                            Schema.Literals([
                              'bt',
                              'country',
                              'gsm',
                              'wcdma',
                              'tdscdma',
                              'lte',
                              'cdma',
                              'wlan',
                              'gps',
                            ]).annotate({
                              description:
                                'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                            }),
                          ).check(Schema.isMinLength(1)),
                          Schema.Literal('').annotate({
                            description:
                              'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                          }),
                        ]).annotate({ description: 'Define position methods to be disabled' }),
                      ),
                      sensors: Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal('all').annotate({
                            description:
                              'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                          }),
                          Schema.Array(
                            Schema.Literals([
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
                            ]).annotate({
                              description:
                                'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                            }),
                          ).check(Schema.isMinLength(1)),
                          Schema.Literal('').annotate({
                            description:
                              'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                          }),
                        ]).annotate({ description: 'Define sensors to be disabled' }),
                      ),
                    }).annotate({
                      description:
                        'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                    }),
                  ),
                  lastModifiedGeofenceTimestamp: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(4102448400000),
                  ).annotate({
                    description:
                      "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                  }),
                  rate: Schema.optionalKey(
                    Schema.Struct({
                      distanceM: Schema.optionalKey(
                        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                          description:
                            'Send an update if the device has moved farther than the specified distance in meters',
                        }),
                      ),
                      sampleMs: Schema.optionalKey(
                        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                          description: 'The rate at which to sample signals in milliseconds',
                        }),
                      ),
                      sendMs: Schema.optionalKey(
                        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                          description: 'The rate at which to send sample results in milliseconds',
                        }),
                      ),
                    }).annotate({
                      description:
                        'This can be used to specify the rates at which the device performs certain tasks.',
                    }),
                  ),
                  sensorAlarmConfig: Schema.Struct({
                    alertAccelerationGMax: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'An upper threshold value for acceleration in g-forces.',
                      }),
                    ),
                    alertAccelerationGMin: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'A lower threshold value for acceleration in g-forces.',
                      }),
                    ),
                    alertBatteryLevelPMax: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'An upper threshold value for battery level percentage.',
                      }),
                    ),
                    alertBatteryLevelPMin: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'A lower threshold value for battery level percentage.',
                      }),
                    ),
                    alertPressureHpaMax: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'An upper threshold value for pressure in hectopascals.',
                      }),
                    ),
                    alertPressureHpaMin: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'A lower threshold value for pressure in hectopascals.',
                      }),
                    ),
                    alertRelativeHumidityMax: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'An upper threshold value for relative humidity percentage.',
                      }),
                    ),
                    alertRelativeHumidityMin: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'A lower threshold value for relative humidity percentage.',
                      }),
                    ),
                    alertTemperatureCMax: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'An upper threshold value for temperature in degrees Celsius.',
                      }),
                    ),
                    alertTemperatureCMin: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'A lower threshold value for temperature in degrees Celsius.',
                      }),
                    ),
                    alertTiltDegreeMax: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'An upper threshold value for tilt in degrees.',
                      }),
                    ),
                    alertTiltDegreeMin: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'A lower threshold value for tilt in degrees.',
                      }),
                    ),
                    isAttachAlertEnabled: Schema.Boolean.pipe(
                      Schema.withDecodingDefault(Effect.succeed(false)),
                    ).annotate({
                      description: 'True if attach sensor alert in device is enabled.',
                    }),
                    isTamperAlertEnabled: Schema.Boolean.pipe(
                      Schema.withDecodingDefault(Effect.succeed(false)),
                    ).annotate({
                      description: 'True if tamper sensor alert in device is enabled.',
                    }),
                  }).annotate({ description: 'The device sensors alarm configuration.\n' }),
                  sensorLoggingConfigurations: Schema.optionalKey(
                    Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          samplingFrequency: Schema.optionalKey(
                            Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
                              description:
                                'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                            }),
                          ),
                          type: Schema.Literals([
                            'acceleration',
                            'pressure',
                            'temperature',
                            'humidity',
                            'gnss',
                          ]).annotate({
                            description: 'Type of single sensor logging configuration',
                          }),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['samplingFrequency', 'type'].includes(key),
                          ),
                        ),
                      ),
                    )
                      .check(Schema.isMinLength(0), Schema.isMaxLength(5))
                      .annotate({
                        description: 'An array of objects that holds sensor logging configurations',
                      }),
                  ),
                  sensorLoggingEnabled: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Flag that sets sensor logging on or off',
                    }),
                  ),
                  stateVersion: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                  ).annotate({
                    description:
                      'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                  }),
                  syncGeofences: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'A boolean value that sets efficient geofencing on or off',
                    }),
                  ),
                  wlanConfigurations: Schema.optionalKey(
                    Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          password: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 8, {
                                expected: 'a string of at least 8 characters',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 63, {
                                expected: 'a string of at most 63 characters',
                              }),
                            ).annotate({
                              description:
                                "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                            }),
                          ),
                          securityMode: Schema.Literals(['none', 'wpa2psk']).annotate({
                            description: 'Selected security mode',
                          }),
                          ssid: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 32, {
                              expected: 'a string of at most 32 characters',
                            }),
                          ).annotate({
                            description:
                              'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                          }),
                          ssidIsHidden: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Flag that informs if SSID is hidden',
                            }),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['password', 'securityMode', 'ssid', 'ssidIsHidden'].includes(key),
                          ),
                        ),
                      ),
                    )
                      .check(Schema.isMinLength(0), Schema.isMaxLength(10))
                      .annotate({
                        description: 'An array of objects that holds wlan configurations',
                      }),
                  ),
                  wlanConnectivityEnabled: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'A boolean value that sets wlan connectivity on or off',
                    }),
                  ),
                }).annotate({ description: 'Contains device configuration settings.\n' }),
                timestamp: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(2),
                    Schema.isLessThanOrEqualTo(4102448400000),
                  ).annotate({
                    description:
                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
                  }),
                ),
              }).annotate({ description: 'The desired shadow of the device.\n' }),
              reported: Schema.optionalKey(
                Schema.Struct({
                  payload: Schema.optionalKey(
                    Schema.Struct({}).annotate({
                      description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
                    }),
                  ),
                  position: Schema.optionalKey(
                    Schema.Struct({
                      accuracy: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                        description:
                          "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                      }),
                      alt: Schema.optionalKey(
                        Schema.Number.annotate({
                          description:
                            'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                        }),
                      ),
                      altaccuracy: Schema.optionalKey(
                        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                          description:
                            "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                        }),
                      ),
                      confidence: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(50),
                          Schema.isLessThanOrEqualTo(95),
                        ).annotate({
                          description:
                            'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                        }),
                      ),
                      floor: Schema.optionalKey(
                        Schema.Struct({
                          id: Schema.String.annotate({ description: 'The building id' }),
                          level: Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(-999),
                            Schema.isLessThanOrEqualTo(999),
                          ).annotate({
                            description: 'The floor in the building in integer format',
                          }),
                          name: Schema.String.annotate({ description: 'The building name' }),
                        }).annotate({
                          description: 'The building where the measurements were taken',
                        }),
                      ),
                      heading: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(359),
                        ).annotate({
                          description:
                            'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                        }),
                      ),
                      lat: Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(-90),
                        Schema.isLessThanOrEqualTo(90),
                      ).annotate({
                        description:
                          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                      }),
                      lng: Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(-180),
                        Schema.isLessThanOrEqualTo(180),
                      ).annotate({
                        description:
                          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                      }),
                      satellitecount: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1),
                          Schema.isLessThanOrEqualTo(50),
                        ).annotate({
                          description:
                            "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                        }),
                      ),
                      speed: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0),
                        ).annotate({
                          description:
                            'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                        }),
                      ),
                      timestamp: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(2),
                          Schema.isLessThanOrEqualTo(4102448400000),
                        ).annotate({ description: 'Timestamp of the position' }),
                      ),
                      type: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                        }),
                      ),
                      wlancount: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1),
                          Schema.isLessThanOrEqualTo(254),
                        ).annotate({
                          description:
                            "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                        }),
                      ),
                    }).annotate({ description: 'The device location' }),
                  ),
                  system: Schema.optionalKey(
                    Schema.Struct({
                      client: Schema.optionalKey(
                        Schema.Struct({
                          accelerometerSensorRange: Schema.optionalKey(
                            Schema.Array(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(-1000),
                                Schema.isLessThanOrEqualTo(1000),
                              ),
                            )
                              .check(Schema.isMaxLength(5))
                              .annotate({
                                description:
                                  'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                              }),
                          ),
                          diagnosticscode: Schema.optionalKey(
                            Schema.Number.annotate({ description: 'Device diagnostics code.' }),
                          ),
                          diskquota: Schema.optionalKey(
                            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                              description: 'Available disk quota in kilobytes.',
                            }),
                          ),
                          firmware: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 1, {
                                expected: 'a string of at least 1 character',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 150, {
                                expected: 'a string of at most 150 characters',
                              }),
                            ).annotate({ description: 'Device firmware version information' }),
                          ),
                          hasAccelerometerSensor: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'True if a device has a sensor to measure acceleration.',
                            }),
                          ),
                          hasAttachSensor: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                            }),
                          ),
                          hasHumiditySensor: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'True if a device has a sensor to measure humidity.',
                            }),
                          ),
                          hasNoBattery: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'False if a device has a battery.',
                            }),
                          ),
                          hasPressureSensor: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'True if a device has a sensor to measure pressure.',
                            }),
                          ),
                          hasTamperSensor: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'True if a device has a sensor to detect if device is disassembled.',
                            }),
                          ),
                          hasTemperatureSensor: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'True if a device has a sensor to measure temperature.',
                            }),
                          ),
                          homenetwork: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                mcc: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(200),
                                    Schema.isLessThanOrEqualTo(999),
                                  ).annotate({ description: 'Mobile Country Code' }),
                                ),
                                mnc: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(0),
                                    Schema.isLessThanOrEqualTo(999),
                                  ).annotate({ description: 'Mobile Network Code' }),
                                ),
                                nid: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(0),
                                    Schema.isLessThanOrEqualTo(65535),
                                  ).annotate({ description: 'Network Id, NID' }),
                                ),
                                sid: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(1),
                                    Schema.isLessThanOrEqualTo(32767),
                                  ).annotate({ description: 'System Id, SID' }),
                                ),
                              }).annotate({
                                description:
                                  'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                              }),
                            )
                              .check(Schema.isMaxLength(2))
                              .annotate({
                                description:
                                  'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                              }),
                          ),
                          manufacturer: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 2, {
                                expected: 'a string of at least 2 characters',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 50, {
                                expected: 'a string of at most 50 characters',
                              }),
                            ).annotate({ description: 'Manufacturer of the device (hardware)' }),
                          ),
                          model: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 1, {
                                expected: 'a string of at least 1 character',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 50, {
                                expected: 'a string of at most 50 characters',
                              }),
                            ).annotate({ description: 'Model of the device (hardware)' }),
                          ),
                          modules: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                firmwareVersion: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 3, {
                                      expected: 'a string of at least 3 characters',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 60, {
                                      expected: 'a string of at most 60 characters',
                                    }),
                                  ).annotate({ description: 'Installed firmware version' }),
                                ),
                                manufacturer: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 2, {
                                      expected: 'a string of at least 2 characters',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 50, {
                                      expected: 'a string of at most 50 characters',
                                    }),
                                  ).annotate({ description: 'Manufacturer name' }),
                                ),
                                model: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 50, {
                                      expected: 'a string of at most 50 characters',
                                    }),
                                  ).annotate({ description: 'Model or chip name' }),
                                ),
                              }).annotate({
                                description: 'Software information of an updateable chip.',
                              }),
                            )
                              .check(Schema.isMaxLength(10))
                              .annotate({
                                description: 'Software information of all updateable chips.',
                              }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 3, {
                                expected: 'a string of at least 3 characters',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 50, {
                                expected: 'a string of at most 50 characters',
                              }),
                            ).annotate({
                              description: 'Name of the client software accessing the HERE API',
                            }),
                          ),
                          platform: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 3, {
                                expected: 'a string of at least 3 characters',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 50, {
                                expected: 'a string of at most 50 characters',
                              }),
                            ).annotate({
                              description:
                                'Software platform information of the device, for example operating system name and version.',
                            }),
                          ),
                          version: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 3, {
                                expected: 'a string of at least 3 characters',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 60, {
                                expected: 'a string of at most 60 characters',
                              }),
                            ).annotate({
                              description:
                                'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                            }),
                          ),
                        }).annotate({
                          description: 'Information about the client device.\n',
                          jsonSchemaExamples: [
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
                      computed: Schema.optionalKey(
                        Schema.Struct({
                          lastMovedTimestamp: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                            }),
                          ),
                          moving: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                            }),
                          ),
                          online: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                            }),
                          ),
                          outlier: Schema.optionalKey(
                            Schema.Struct({
                              correctedPosition: Schema.optionalKey(
                                Schema.Struct({
                                  accuracy: Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(0),
                                  ).annotate({
                                    description:
                                      "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                  }),
                                  lat: Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(-90),
                                    Schema.isLessThanOrEqualTo(90),
                                  ).annotate({
                                    description:
                                      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                  }),
                                  lng: Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(-180),
                                    Schema.isLessThanOrEqualTo(180),
                                  ).annotate({
                                    description:
                                      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                  }),
                                  timestamp: Schema.optionalKey(
                                    Schema.Number.check(
                                      Schema.isInt(),
                                      Schema.isGreaterThanOrEqualTo(2),
                                      Schema.isLessThanOrEqualTo(4102448400000),
                                    ).annotate({
                                      description:
                                        'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                    }),
                                  ),
                                }).annotate({
                                  description: 'HERE Tracking estimate of more correct position.',
                                }),
                              ),
                              reason: Schema.String.annotate({
                                description: 'Reason why position was considered to be an outlier.',
                              }),
                            }).annotate({
                              description:
                                'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                            }),
                          ),
                        }).annotate({
                          description:
                            'Values computed by HERE Tracking based on other data available.',
                        }),
                      ),
                      iccid: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 18, {
                            expected: 'a string of at least 18 characters',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 22, {
                            expected: 'a string of at most 22 characters',
                          }),
                        ).annotate({
                          description: 'SIM card integrated circuit card identifier (ICCID)',
                        }),
                      ),
                      imsi: Schema.optionalKey(
                        Schema.String.check(Schema.isPattern(/^[0-9]{1,15}$/)).annotate({
                          description: "The IMSI of the device's SIM card.\n",
                          jsonSchemaExamples: ['123456789012345'],
                        }),
                      ),
                      mode: Schema.optionalKey(
                        Schema.Literals([
                          'unknown',
                          'normal',
                          'flight',
                          'transport',
                          'sleep',
                        ]).annotate({
                          description:
                            "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                        }),
                      ),
                      phoneNumber: Schema.optionalKey(
                        Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/)).annotate({
                          description:
                            'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                          jsonSchemaExamples: ['+491234567890'],
                        }),
                      ),
                      reportedSensorData: Schema.optionalKey(
                        Schema.Struct({
                          accelerationG: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(-100),
                              Schema.isLessThanOrEqualTo(100),
                            ).annotate({ description: 'A g-force value of acceleration.' }),
                          ),
                          batteryIsCharging: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'True if device battery is charging.',
                            }),
                          ),
                          batteryLevel: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(100),
                            ).annotate({ description: 'A value of percentage battery level.' }),
                          ),
                          deviceIsAttached: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'True if device is attached to an object.',
                            }),
                          ),
                          deviceIsStationary: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: "True if device hasn't detected movement.",
                            }),
                          ),
                          deviceIsTampered: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'True if device is tampered.' }),
                          ),
                          pressureHpa: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(300),
                              Schema.isLessThanOrEqualTo(1500),
                            ).annotate({ description: 'A value of pressure in hectopascal.' }),
                          ),
                          relativeHumidity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(100),
                            ).annotate({ description: 'A value of relative humidity in percent.' }),
                          ),
                          temperatureC: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(-70),
                              Schema.isLessThanOrEqualTo(100),
                            ).annotate({ description: 'A value of temperature in celcius.' }),
                          ),
                          tiltDegree: Schema.optionalKey(
                            Schema.Number.annotate({ description: 'A value of tilt in degrees.' }),
                          ),
                        }).annotate({
                          description:
                            'The last known device sensor data reported by the device.\n',
                        }),
                      ),
                      stateVersion: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0),
                        ).annotate({
                          description:
                            'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                        }),
                      ),
                    }).annotate({
                      description:
                        'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                    }),
                  ),
                  timestamp: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(2),
                      Schema.isLessThanOrEqualTo(4102448400000),
                    ).annotate({
                      description:
                        'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
                    }),
                  ),
                }).annotate({
                  description:
                    'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
                }),
              ),
            }).annotate({ description: 'The data that Shadows persists for each device.\n' }),
            externalId: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description: 'Virtual device external ID, only present when the device is virtual',
              }),
            ),
            statusCode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            trackingId: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
              }),
            ),
          }),
        ).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(Schema.String.annotate({ description: 'Health status' })),
        }).annotate({ jsonSchemaExamples: [{ message: 'healthy' }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShadowsV2Version: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description:
            'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShadowsV2TrackingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ),
          ),
          trackingId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          desired: Schema.Struct({
            payload: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
              }),
            ),
            system: Schema.Struct({
              detectOutliers: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'A boolean value that sets outlier detection on or off',
                }),
              ),
              disableTracking: Schema.optionalKey(
                Schema.Struct({
                  periods: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        begin: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(2),
                            Schema.isLessThanOrEqualTo(4102448400000),
                          ).annotate({
                            description:
                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                          }),
                        ),
                        end: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(2),
                            Schema.isLessThanOrEqualTo(4102448400000),
                          ).annotate({
                            description:
                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                          }),
                        ),
                      }),
                    )
                      .check(Schema.isMinLength(0), Schema.isMaxLength(1))
                      .annotate({
                        description:
                          'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                      }),
                  ),
                  position: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal('all').annotate({
                        description:
                          'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                      }),
                      Schema.Array(
                        Schema.Literals([
                          'bt',
                          'country',
                          'gsm',
                          'wcdma',
                          'tdscdma',
                          'lte',
                          'cdma',
                          'wlan',
                          'gps',
                        ]).annotate({
                          description:
                            'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                        }),
                      ).check(Schema.isMinLength(1)),
                      Schema.Literal('').annotate({
                        description:
                          'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                      }),
                    ]).annotate({ description: 'Define position methods to be disabled' }),
                  ),
                  sensors: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal('all').annotate({
                        description:
                          'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                      }),
                      Schema.Array(
                        Schema.Literals([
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
                        ]).annotate({
                          description:
                            'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                        }),
                      ).check(Schema.isMinLength(1)),
                      Schema.Literal('').annotate({
                        description:
                          'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                      }),
                    ]).annotate({ description: 'Define sensors to be disabled' }),
                  ),
                }).annotate({
                  description:
                    'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                }),
              ),
              lastModifiedGeofenceTimestamp: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(4102448400000),
              ).annotate({
                description:
                  "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
              }),
              rate: Schema.optionalKey(
                Schema.Struct({
                  distanceM: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description:
                        'Send an update if the device has moved farther than the specified distance in meters',
                    }),
                  ),
                  sampleMs: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description: 'The rate at which to sample signals in milliseconds',
                    }),
                  ),
                  sendMs: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description: 'The rate at which to send sample results in milliseconds',
                    }),
                  ),
                }).annotate({
                  description:
                    'This can be used to specify the rates at which the device performs certain tasks.',
                }),
              ),
              sensorAlarmConfig: Schema.Struct({
                alertAccelerationGMax: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'An upper threshold value for acceleration in g-forces.',
                  }),
                ),
                alertAccelerationGMin: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'A lower threshold value for acceleration in g-forces.',
                  }),
                ),
                alertBatteryLevelPMax: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'An upper threshold value for battery level percentage.',
                  }),
                ),
                alertBatteryLevelPMin: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'A lower threshold value for battery level percentage.',
                  }),
                ),
                alertPressureHpaMax: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'An upper threshold value for pressure in hectopascals.',
                  }),
                ),
                alertPressureHpaMin: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'A lower threshold value for pressure in hectopascals.',
                  }),
                ),
                alertRelativeHumidityMax: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'An upper threshold value for relative humidity percentage.',
                  }),
                ),
                alertRelativeHumidityMin: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'A lower threshold value for relative humidity percentage.',
                  }),
                ),
                alertTemperatureCMax: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'An upper threshold value for temperature in degrees Celsius.',
                  }),
                ),
                alertTemperatureCMin: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'A lower threshold value for temperature in degrees Celsius.',
                  }),
                ),
                alertTiltDegreeMax: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'An upper threshold value for tilt in degrees.',
                  }),
                ),
                alertTiltDegreeMin: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'A lower threshold value for tilt in degrees.',
                  }),
                ),
                isAttachAlertEnabled: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({ description: 'True if attach sensor alert in device is enabled.' }),
                isTamperAlertEnabled: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({ description: 'True if tamper sensor alert in device is enabled.' }),
              }).annotate({ description: 'The device sensors alarm configuration.\n' }),
              sensorLoggingConfigurations: Schema.optionalKey(
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      samplingFrequency: Schema.optionalKey(
                        Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
                          description:
                            'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                        }),
                      ),
                      type: Schema.Literals([
                        'acceleration',
                        'pressure',
                        'temperature',
                        'humidity',
                        'gnss',
                      ]).annotate({ description: 'Type of single sensor logging configuration' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['samplingFrequency', 'type'].includes(key),
                      ),
                    ),
                  ),
                )
                  .check(Schema.isMinLength(0), Schema.isMaxLength(5))
                  .annotate({
                    description: 'An array of objects that holds sensor logging configurations',
                  }),
              ),
              sensorLoggingEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Flag that sets sensor logging on or off' }),
              ),
              stateVersion: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
              ).annotate({
                description:
                  'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
              }),
              syncGeofences: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'A boolean value that sets efficient geofencing on or off',
                }),
              ),
              wlanConfigurations: Schema.optionalKey(
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      password: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 8, {
                            expected: 'a string of at least 8 characters',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 63, {
                            expected: 'a string of at most 63 characters',
                          }),
                        ).annotate({
                          description:
                            "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                        }),
                      ),
                      securityMode: Schema.Literals(['none', 'wpa2psk']).annotate({
                        description: 'Selected security mode',
                      }),
                      ssid: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 32, {
                          expected: 'a string of at most 32 characters',
                        }),
                      ).annotate({
                        description:
                          'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                      }),
                      ssidIsHidden: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Flag that informs if SSID is hidden',
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['password', 'securityMode', 'ssid', 'ssidIsHidden'].includes(key),
                      ),
                    ),
                  ),
                )
                  .check(Schema.isMinLength(0), Schema.isMaxLength(10))
                  .annotate({ description: 'An array of objects that holds wlan configurations' }),
              ),
              wlanConnectivityEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'A boolean value that sets wlan connectivity on or off',
                }),
              ),
            }).annotate({ description: 'Contains device configuration settings.\n' }),
            timestamp: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(2),
                Schema.isLessThanOrEqualTo(4102448400000),
              ).annotate({
                description:
                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
              }),
            ),
          }).annotate({ description: 'The desired shadow of the device.\n' }),
          reported: Schema.optionalKey(
            Schema.Struct({
              payload: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
                }),
              ),
              position: Schema.optionalKey(
                Schema.Struct({
                  accuracy: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                    description:
                      "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                  }),
                  alt: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                    }),
                  ),
                  altaccuracy: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description:
                        "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                    }),
                  ),
                  confidence: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(50),
                      Schema.isLessThanOrEqualTo(95),
                    ).annotate({
                      description:
                        'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                    }),
                  ),
                  floor: Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.String.annotate({ description: 'The building id' }),
                      level: Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(-999),
                        Schema.isLessThanOrEqualTo(999),
                      ).annotate({ description: 'The floor in the building in integer format' }),
                      name: Schema.String.annotate({ description: 'The building name' }),
                    }).annotate({ description: 'The building where the measurements were taken' }),
                  ),
                  heading: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(359),
                    ).annotate({
                      description:
                        'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                    }),
                  ),
                  lat: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(-90),
                    Schema.isLessThanOrEqualTo(90),
                  ).annotate({
                    description:
                      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                  }),
                  lng: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(-180),
                    Schema.isLessThanOrEqualTo(180),
                  ).annotate({
                    description:
                      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                  }),
                  satellitecount: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(50),
                    ).annotate({
                      description:
                        "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                    }),
                  ),
                  speed: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description:
                        'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                    }),
                  ),
                  timestamp: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(2),
                      Schema.isLessThanOrEqualTo(4102448400000),
                    ).annotate({ description: 'Timestamp of the position' }),
                  ),
                  type: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                    }),
                  ),
                  wlancount: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(254),
                    ).annotate({
                      description:
                        "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                    }),
                  ),
                }).annotate({ description: 'The device location' }),
              ),
              system: Schema.optionalKey(
                Schema.Struct({
                  client: Schema.optionalKey(
                    Schema.Struct({
                      accelerometerSensorRange: Schema.optionalKey(
                        Schema.Array(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(-1000),
                            Schema.isLessThanOrEqualTo(1000),
                          ),
                        )
                          .check(Schema.isMaxLength(5))
                          .annotate({
                            description:
                              'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                          }),
                      ),
                      diagnosticscode: Schema.optionalKey(
                        Schema.Number.annotate({ description: 'Device diagnostics code.' }),
                      ),
                      diskquota: Schema.optionalKey(
                        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                          description: 'Available disk quota in kilobytes.',
                        }),
                      ),
                      firmware: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 150, {
                            expected: 'a string of at most 150 characters',
                          }),
                        ).annotate({ description: 'Device firmware version information' }),
                      ),
                      hasAccelerometerSensor: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'True if a device has a sensor to measure acceleration.',
                        }),
                      ),
                      hasAttachSensor: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                        }),
                      ),
                      hasHumiditySensor: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'True if a device has a sensor to measure humidity.',
                        }),
                      ),
                      hasNoBattery: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'False if a device has a battery.',
                        }),
                      ),
                      hasPressureSensor: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'True if a device has a sensor to measure pressure.',
                        }),
                      ),
                      hasTamperSensor: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'True if a device has a sensor to detect if device is disassembled.',
                        }),
                      ),
                      hasTemperatureSensor: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'True if a device has a sensor to measure temperature.',
                        }),
                      ),
                      homenetwork: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            mcc: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(200),
                                Schema.isLessThanOrEqualTo(999),
                              ).annotate({ description: 'Mobile Country Code' }),
                            ),
                            mnc: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(999),
                              ).annotate({ description: 'Mobile Network Code' }),
                            ),
                            nid: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(65535),
                              ).annotate({ description: 'Network Id, NID' }),
                            ),
                            sid: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(1),
                                Schema.isLessThanOrEqualTo(32767),
                              ).annotate({ description: 'System Id, SID' }),
                            ),
                          }).annotate({
                            description:
                              'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                          }),
                        )
                          .check(Schema.isMaxLength(2))
                          .annotate({
                            description:
                              'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                          }),
                      ),
                      manufacturer: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 2, {
                            expected: 'a string of at least 2 characters',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 50, {
                            expected: 'a string of at most 50 characters',
                          }),
                        ).annotate({ description: 'Manufacturer of the device (hardware)' }),
                      ),
                      model: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 50, {
                            expected: 'a string of at most 50 characters',
                          }),
                        ).annotate({ description: 'Model of the device (hardware)' }),
                      ),
                      modules: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            firmwareVersion: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 3, {
                                  expected: 'a string of at least 3 characters',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 60, {
                                  expected: 'a string of at most 60 characters',
                                }),
                              ).annotate({ description: 'Installed firmware version' }),
                            ),
                            manufacturer: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 2, {
                                  expected: 'a string of at least 2 characters',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 50, {
                                  expected: 'a string of at most 50 characters',
                                }),
                              ).annotate({ description: 'Manufacturer name' }),
                            ),
                            model: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 50, {
                                  expected: 'a string of at most 50 characters',
                                }),
                              ).annotate({ description: 'Model or chip name' }),
                            ),
                          }).annotate({
                            description: 'Software information of an updateable chip.',
                          }),
                        )
                          .check(Schema.isMaxLength(10))
                          .annotate({
                            description: 'Software information of all updateable chips.',
                          }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 3, {
                            expected: 'a string of at least 3 characters',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 50, {
                            expected: 'a string of at most 50 characters',
                          }),
                        ).annotate({
                          description: 'Name of the client software accessing the HERE API',
                        }),
                      ),
                      platform: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 3, {
                            expected: 'a string of at least 3 characters',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 50, {
                            expected: 'a string of at most 50 characters',
                          }),
                        ).annotate({
                          description:
                            'Software platform information of the device, for example operating system name and version.',
                        }),
                      ),
                      version: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 3, {
                            expected: 'a string of at least 3 characters',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 60, {
                            expected: 'a string of at most 60 characters',
                          }),
                        ).annotate({
                          description:
                            'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                        }),
                      ),
                    }).annotate({
                      description: 'Information about the client device.\n',
                      jsonSchemaExamples: [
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
                  computed: Schema.optionalKey(
                    Schema.Struct({
                      lastMovedTimestamp: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                        }),
                      ),
                      moving: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                        }),
                      ),
                      online: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                        }),
                      ),
                      outlier: Schema.optionalKey(
                        Schema.Struct({
                          correctedPosition: Schema.optionalKey(
                            Schema.Struct({
                              accuracy: Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(0),
                              ).annotate({
                                description:
                                  "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                              }),
                              lat: Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(-90),
                                Schema.isLessThanOrEqualTo(90),
                              ).annotate({
                                description:
                                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                              }),
                              lng: Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(-180),
                                Schema.isLessThanOrEqualTo(180),
                              ).annotate({
                                description:
                                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                              }),
                              timestamp: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(2),
                                  Schema.isLessThanOrEqualTo(4102448400000),
                                ).annotate({
                                  description:
                                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                }),
                              ),
                            }).annotate({
                              description: 'HERE Tracking estimate of more correct position.',
                            }),
                          ),
                          reason: Schema.String.annotate({
                            description: 'Reason why position was considered to be an outlier.',
                          }),
                        }).annotate({
                          description:
                            'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                        }),
                      ),
                    }).annotate({
                      description:
                        'Values computed by HERE Tracking based on other data available.',
                    }),
                  ),
                  iccid: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 18, {
                        expected: 'a string of at least 18 characters',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 22, {
                        expected: 'a string of at most 22 characters',
                      }),
                    ).annotate({
                      description: 'SIM card integrated circuit card identifier (ICCID)',
                    }),
                  ),
                  imsi: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^[0-9]{1,15}$/)).annotate({
                      description: "The IMSI of the device's SIM card.\n",
                      jsonSchemaExamples: ['123456789012345'],
                    }),
                  ),
                  mode: Schema.optionalKey(
                    Schema.Literals(['unknown', 'normal', 'flight', 'transport', 'sleep']).annotate(
                      {
                        description:
                          "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                      },
                    ),
                  ),
                  phoneNumber: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/)).annotate({
                      description:
                        'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                      jsonSchemaExamples: ['+491234567890'],
                    }),
                  ),
                  reportedSensorData: Schema.optionalKey(
                    Schema.Struct({
                      accelerationG: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(-100),
                          Schema.isLessThanOrEqualTo(100),
                        ).annotate({ description: 'A g-force value of acceleration.' }),
                      ),
                      batteryIsCharging: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'True if device battery is charging.',
                        }),
                      ),
                      batteryLevel: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(100),
                        ).annotate({ description: 'A value of percentage battery level.' }),
                      ),
                      deviceIsAttached: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'True if device is attached to an object.',
                        }),
                      ),
                      deviceIsStationary: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: "True if device hasn't detected movement.",
                        }),
                      ),
                      deviceIsTampered: Schema.optionalKey(
                        Schema.Boolean.annotate({ description: 'True if device is tampered.' }),
                      ),
                      pressureHpa: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(300),
                          Schema.isLessThanOrEqualTo(1500),
                        ).annotate({ description: 'A value of pressure in hectopascal.' }),
                      ),
                      relativeHumidity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(100),
                        ).annotate({ description: 'A value of relative humidity in percent.' }),
                      ),
                      temperatureC: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(-70),
                          Schema.isLessThanOrEqualTo(100),
                        ).annotate({ description: 'A value of temperature in celcius.' }),
                      ),
                      tiltDegree: Schema.optionalKey(
                        Schema.Number.annotate({ description: 'A value of tilt in degrees.' }),
                      ),
                    }).annotate({
                      description: 'The last known device sensor data reported by the device.\n',
                    }),
                  ),
                  stateVersion: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description:
                        'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                    }),
                  ),
                }).annotate({
                  description:
                    'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                }),
              ),
              timestamp: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(2),
                  Schema.isLessThanOrEqualTo(4102448400000),
                ).annotate({
                  description:
                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
                }),
              ),
            }).annotate({
              description:
                'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
            }),
          ),
        }).annotate({ description: 'The data that Shadows persists for each device.\n' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShadowsV2TrackingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ),
          ),
          trackingId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
          desired: Schema.StructWithRest(
            Schema.Struct({
              payload: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
                }),
              ),
              system: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    detectOutliers: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'A boolean value that sets outlier detection on or off',
                      }),
                    ),
                    disableTracking: Schema.optionalKey(
                      Schema.Struct({
                        periods: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              begin: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(2),
                                  Schema.isLessThanOrEqualTo(4102448400000),
                                ).annotate({
                                  description:
                                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                }),
                              ),
                              end: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(2),
                                  Schema.isLessThanOrEqualTo(4102448400000),
                                ).annotate({
                                  description:
                                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                }),
                              ),
                            }),
                          )
                            .check(Schema.isMinLength(0), Schema.isMaxLength(1))
                            .annotate({
                              description:
                                'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                            }),
                        ),
                        position: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal('all').annotate({
                              description:
                                'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                            }),
                            Schema.Array(
                              Schema.Literals([
                                'bt',
                                'country',
                                'gsm',
                                'wcdma',
                                'tdscdma',
                                'lte',
                                'cdma',
                                'wlan',
                                'gps',
                              ]).annotate({
                                description:
                                  'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                              }),
                            ).check(Schema.isMinLength(1)),
                            Schema.Literal('').annotate({
                              description:
                                'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                            }),
                          ]).annotate({ description: 'Define position methods to be disabled' }),
                        ),
                        sensors: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal('all').annotate({
                              description:
                                'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                            }),
                            Schema.Array(
                              Schema.Literals([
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
                              ]).annotate({
                                description:
                                  'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                              }),
                            ).check(Schema.isMinLength(1)),
                            Schema.Literal('').annotate({
                              description:
                                'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                            }),
                          ]).annotate({ description: 'Define sensors to be disabled' }),
                        ),
                      }).annotate({
                        description:
                          'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                      }),
                    ),
                    rate: Schema.optionalKey(
                      Schema.Struct({
                        distanceM: Schema.optionalKey(
                          Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                            description:
                              'Send an update if the device has moved farther than the specified distance in meters',
                          }),
                        ),
                        sampleMs: Schema.optionalKey(
                          Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                            description: 'The rate at which to sample signals in milliseconds',
                          }),
                        ),
                        sendMs: Schema.optionalKey(
                          Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                            description: 'The rate at which to send sample results in milliseconds',
                          }),
                        ),
                      }).annotate({
                        description:
                          'This can be used to specify the rates at which the device performs certain tasks.',
                      }),
                    ),
                    sensorLoggingConfigurations: Schema.optionalKey(
                      Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            samplingFrequency: Schema.optionalKey(
                              Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
                                description:
                                  'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                              }),
                            ),
                            type: Schema.Literals([
                              'acceleration',
                              'pressure',
                              'temperature',
                              'humidity',
                              'gnss',
                            ]).annotate({
                              description: 'Type of single sensor logging configuration',
                            }),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['samplingFrequency', 'type'].includes(key),
                            ),
                          ),
                        ),
                      )
                        .check(Schema.isMinLength(0), Schema.isMaxLength(5))
                        .annotate({
                          description:
                            'An array of objects that holds sensor logging configurations',
                        }),
                    ),
                    sensorLoggingEnabled: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Flag that sets sensor logging on or off',
                      }),
                    ),
                    syncGeofences: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'A boolean value that sets efficient geofencing on or off',
                      }),
                    ),
                    wlanConfigurations: Schema.optionalKey(
                      Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            password: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 8, {
                                  expected: 'a string of at least 8 characters',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 63, {
                                  expected: 'a string of at most 63 characters',
                                }),
                              ).annotate({
                                description:
                                  "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                              }),
                            ),
                            securityMode: Schema.Literals(['none', 'wpa2psk']).annotate({
                              description: 'Selected security mode',
                            }),
                            ssid: Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 1, {
                                expected: 'a string of at least 1 character',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 32, {
                                expected: 'a string of at most 32 characters',
                              }),
                            ).annotate({
                              description:
                                'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                            }),
                            ssidIsHidden: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Flag that informs if SSID is hidden',
                              }),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['password', 'securityMode', 'ssid', 'ssidIsHidden'].includes(key),
                            ),
                          ),
                        ),
                      )
                        .check(Schema.isMinLength(0), Schema.isMaxLength(10))
                        .annotate({
                          description: 'An array of objects that holds wlan configurations',
                        }),
                    ),
                    wlanConnectivityEnabled: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'A boolean value that sets wlan connectivity on or off',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'detectOutliers',
                          'disableTracking',
                          'rate',
                          'sensorLoggingConfigurations',
                          'sensorLoggingEnabled',
                          'syncGeofences',
                          'wlanConfigurations',
                          'wlanConnectivityEnabled',
                        ].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description:
                      'Contains values for the device configuration. HERE Tracking uses these values\nfor various application flows.\n',
                  }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['payload', 'system'].includes(key)),
              ),
            )
            .annotate({ description: 'The desired shadow of the device.\n' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          desired: Schema.Struct({
            payload: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
              }),
            ),
            system: Schema.Struct({
              detectOutliers: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'A boolean value that sets outlier detection on or off',
                }),
              ),
              disableTracking: Schema.optionalKey(
                Schema.Struct({
                  periods: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        begin: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(2),
                            Schema.isLessThanOrEqualTo(4102448400000),
                          ).annotate({
                            description:
                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                          }),
                        ),
                        end: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(2),
                            Schema.isLessThanOrEqualTo(4102448400000),
                          ).annotate({
                            description:
                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                          }),
                        ),
                      }),
                    )
                      .check(Schema.isMinLength(0), Schema.isMaxLength(1))
                      .annotate({
                        description:
                          'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                      }),
                  ),
                  position: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal('all').annotate({
                        description:
                          'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                      }),
                      Schema.Array(
                        Schema.Literals([
                          'bt',
                          'country',
                          'gsm',
                          'wcdma',
                          'tdscdma',
                          'lte',
                          'cdma',
                          'wlan',
                          'gps',
                        ]).annotate({
                          description:
                            'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                        }),
                      ).check(Schema.isMinLength(1)),
                      Schema.Literal('').annotate({
                        description:
                          'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                      }),
                    ]).annotate({ description: 'Define position methods to be disabled' }),
                  ),
                  sensors: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal('all').annotate({
                        description:
                          'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                      }),
                      Schema.Array(
                        Schema.Literals([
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
                        ]).annotate({
                          description:
                            'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                        }),
                      ).check(Schema.isMinLength(1)),
                      Schema.Literal('').annotate({
                        description:
                          'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                      }),
                    ]).annotate({ description: 'Define sensors to be disabled' }),
                  ),
                }).annotate({
                  description:
                    'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                }),
              ),
              lastModifiedGeofenceTimestamp: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(4102448400000),
              ).annotate({
                description:
                  "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
              }),
              rate: Schema.optionalKey(
                Schema.Struct({
                  distanceM: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description:
                        'Send an update if the device has moved farther than the specified distance in meters',
                    }),
                  ),
                  sampleMs: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description: 'The rate at which to sample signals in milliseconds',
                    }),
                  ),
                  sendMs: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description: 'The rate at which to send sample results in milliseconds',
                    }),
                  ),
                }).annotate({
                  description:
                    'This can be used to specify the rates at which the device performs certain tasks.',
                }),
              ),
              sensorAlarmConfig: Schema.Struct({
                alertAccelerationGMax: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'An upper threshold value for acceleration in g-forces.',
                  }),
                ),
                alertAccelerationGMin: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'A lower threshold value for acceleration in g-forces.',
                  }),
                ),
                alertBatteryLevelPMax: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'An upper threshold value for battery level percentage.',
                  }),
                ),
                alertBatteryLevelPMin: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'A lower threshold value for battery level percentage.',
                  }),
                ),
                alertPressureHpaMax: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'An upper threshold value for pressure in hectopascals.',
                  }),
                ),
                alertPressureHpaMin: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'A lower threshold value for pressure in hectopascals.',
                  }),
                ),
                alertRelativeHumidityMax: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'An upper threshold value for relative humidity percentage.',
                  }),
                ),
                alertRelativeHumidityMin: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'A lower threshold value for relative humidity percentage.',
                  }),
                ),
                alertTemperatureCMax: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'An upper threshold value for temperature in degrees Celsius.',
                  }),
                ),
                alertTemperatureCMin: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'A lower threshold value for temperature in degrees Celsius.',
                  }),
                ),
                alertTiltDegreeMax: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'An upper threshold value for tilt in degrees.',
                  }),
                ),
                alertTiltDegreeMin: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'A lower threshold value for tilt in degrees.',
                  }),
                ),
                isAttachAlertEnabled: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({ description: 'True if attach sensor alert in device is enabled.' }),
                isTamperAlertEnabled: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({ description: 'True if tamper sensor alert in device is enabled.' }),
              }).annotate({ description: 'The device sensors alarm configuration.\n' }),
              sensorLoggingConfigurations: Schema.optionalKey(
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      samplingFrequency: Schema.optionalKey(
                        Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
                          description:
                            'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                        }),
                      ),
                      type: Schema.Literals([
                        'acceleration',
                        'pressure',
                        'temperature',
                        'humidity',
                        'gnss',
                      ]).annotate({ description: 'Type of single sensor logging configuration' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['samplingFrequency', 'type'].includes(key),
                      ),
                    ),
                  ),
                )
                  .check(Schema.isMinLength(0), Schema.isMaxLength(5))
                  .annotate({
                    description: 'An array of objects that holds sensor logging configurations',
                  }),
              ),
              sensorLoggingEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Flag that sets sensor logging on or off' }),
              ),
              stateVersion: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
              ).annotate({
                description:
                  'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
              }),
              syncGeofences: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'A boolean value that sets efficient geofencing on or off',
                }),
              ),
              wlanConfigurations: Schema.optionalKey(
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      password: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 8, {
                            expected: 'a string of at least 8 characters',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 63, {
                            expected: 'a string of at most 63 characters',
                          }),
                        ).annotate({
                          description:
                            "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                        }),
                      ),
                      securityMode: Schema.Literals(['none', 'wpa2psk']).annotate({
                        description: 'Selected security mode',
                      }),
                      ssid: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 32, {
                          expected: 'a string of at most 32 characters',
                        }),
                      ).annotate({
                        description:
                          'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                      }),
                      ssidIsHidden: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Flag that informs if SSID is hidden',
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['password', 'securityMode', 'ssid', 'ssidIsHidden'].includes(key),
                      ),
                    ),
                  ),
                )
                  .check(Schema.isMinLength(0), Schema.isMaxLength(10))
                  .annotate({ description: 'An array of objects that holds wlan configurations' }),
              ),
              wlanConnectivityEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'A boolean value that sets wlan connectivity on or off',
                }),
              ),
            }).annotate({ description: 'Contains device configuration settings.\n' }),
            timestamp: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(2),
                Schema.isLessThanOrEqualTo(4102448400000),
              ).annotate({
                description:
                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
              }),
            ),
          }).annotate({ description: 'The desired shadow of the device.\n' }),
          reported: Schema.optionalKey(
            Schema.Struct({
              payload: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
                }),
              ),
              position: Schema.optionalKey(
                Schema.Struct({
                  accuracy: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                    description:
                      "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                  }),
                  alt: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                    }),
                  ),
                  altaccuracy: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description:
                        "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                    }),
                  ),
                  confidence: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(50),
                      Schema.isLessThanOrEqualTo(95),
                    ).annotate({
                      description:
                        'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                    }),
                  ),
                  floor: Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.String.annotate({ description: 'The building id' }),
                      level: Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(-999),
                        Schema.isLessThanOrEqualTo(999),
                      ).annotate({ description: 'The floor in the building in integer format' }),
                      name: Schema.String.annotate({ description: 'The building name' }),
                    }).annotate({ description: 'The building where the measurements were taken' }),
                  ),
                  heading: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(359),
                    ).annotate({
                      description:
                        'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                    }),
                  ),
                  lat: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(-90),
                    Schema.isLessThanOrEqualTo(90),
                  ).annotate({
                    description:
                      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                  }),
                  lng: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(-180),
                    Schema.isLessThanOrEqualTo(180),
                  ).annotate({
                    description:
                      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                  }),
                  satellitecount: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(50),
                    ).annotate({
                      description:
                        "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                    }),
                  ),
                  speed: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description:
                        'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                    }),
                  ),
                  timestamp: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(2),
                      Schema.isLessThanOrEqualTo(4102448400000),
                    ).annotate({ description: 'Timestamp of the position' }),
                  ),
                  type: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                    }),
                  ),
                  wlancount: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(254),
                    ).annotate({
                      description:
                        "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                    }),
                  ),
                }).annotate({ description: 'The device location' }),
              ),
              system: Schema.optionalKey(
                Schema.Struct({
                  client: Schema.optionalKey(
                    Schema.Struct({
                      accelerometerSensorRange: Schema.optionalKey(
                        Schema.Array(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(-1000),
                            Schema.isLessThanOrEqualTo(1000),
                          ),
                        )
                          .check(Schema.isMaxLength(5))
                          .annotate({
                            description:
                              'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                          }),
                      ),
                      diagnosticscode: Schema.optionalKey(
                        Schema.Number.annotate({ description: 'Device diagnostics code.' }),
                      ),
                      diskquota: Schema.optionalKey(
                        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                          description: 'Available disk quota in kilobytes.',
                        }),
                      ),
                      firmware: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 150, {
                            expected: 'a string of at most 150 characters',
                          }),
                        ).annotate({ description: 'Device firmware version information' }),
                      ),
                      hasAccelerometerSensor: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'True if a device has a sensor to measure acceleration.',
                        }),
                      ),
                      hasAttachSensor: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                        }),
                      ),
                      hasHumiditySensor: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'True if a device has a sensor to measure humidity.',
                        }),
                      ),
                      hasNoBattery: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'False if a device has a battery.',
                        }),
                      ),
                      hasPressureSensor: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'True if a device has a sensor to measure pressure.',
                        }),
                      ),
                      hasTamperSensor: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'True if a device has a sensor to detect if device is disassembled.',
                        }),
                      ),
                      hasTemperatureSensor: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'True if a device has a sensor to measure temperature.',
                        }),
                      ),
                      homenetwork: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            mcc: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(200),
                                Schema.isLessThanOrEqualTo(999),
                              ).annotate({ description: 'Mobile Country Code' }),
                            ),
                            mnc: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(999),
                              ).annotate({ description: 'Mobile Network Code' }),
                            ),
                            nid: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(65535),
                              ).annotate({ description: 'Network Id, NID' }),
                            ),
                            sid: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(1),
                                Schema.isLessThanOrEqualTo(32767),
                              ).annotate({ description: 'System Id, SID' }),
                            ),
                          }).annotate({
                            description:
                              'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                          }),
                        )
                          .check(Schema.isMaxLength(2))
                          .annotate({
                            description:
                              'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                          }),
                      ),
                      manufacturer: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 2, {
                            expected: 'a string of at least 2 characters',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 50, {
                            expected: 'a string of at most 50 characters',
                          }),
                        ).annotate({ description: 'Manufacturer of the device (hardware)' }),
                      ),
                      model: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 50, {
                            expected: 'a string of at most 50 characters',
                          }),
                        ).annotate({ description: 'Model of the device (hardware)' }),
                      ),
                      modules: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            firmwareVersion: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 3, {
                                  expected: 'a string of at least 3 characters',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 60, {
                                  expected: 'a string of at most 60 characters',
                                }),
                              ).annotate({ description: 'Installed firmware version' }),
                            ),
                            manufacturer: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 2, {
                                  expected: 'a string of at least 2 characters',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 50, {
                                  expected: 'a string of at most 50 characters',
                                }),
                              ).annotate({ description: 'Manufacturer name' }),
                            ),
                            model: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 50, {
                                  expected: 'a string of at most 50 characters',
                                }),
                              ).annotate({ description: 'Model or chip name' }),
                            ),
                          }).annotate({
                            description: 'Software information of an updateable chip.',
                          }),
                        )
                          .check(Schema.isMaxLength(10))
                          .annotate({
                            description: 'Software information of all updateable chips.',
                          }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 3, {
                            expected: 'a string of at least 3 characters',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 50, {
                            expected: 'a string of at most 50 characters',
                          }),
                        ).annotate({
                          description: 'Name of the client software accessing the HERE API',
                        }),
                      ),
                      platform: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 3, {
                            expected: 'a string of at least 3 characters',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 50, {
                            expected: 'a string of at most 50 characters',
                          }),
                        ).annotate({
                          description:
                            'Software platform information of the device, for example operating system name and version.',
                        }),
                      ),
                      version: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 3, {
                            expected: 'a string of at least 3 characters',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 60, {
                            expected: 'a string of at most 60 characters',
                          }),
                        ).annotate({
                          description:
                            'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                        }),
                      ),
                    }).annotate({
                      description: 'Information about the client device.\n',
                      jsonSchemaExamples: [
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
                  computed: Schema.optionalKey(
                    Schema.Struct({
                      lastMovedTimestamp: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                        }),
                      ),
                      moving: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                        }),
                      ),
                      online: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                        }),
                      ),
                      outlier: Schema.optionalKey(
                        Schema.Struct({
                          correctedPosition: Schema.optionalKey(
                            Schema.Struct({
                              accuracy: Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(0),
                              ).annotate({
                                description:
                                  "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                              }),
                              lat: Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(-90),
                                Schema.isLessThanOrEqualTo(90),
                              ).annotate({
                                description:
                                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                              }),
                              lng: Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(-180),
                                Schema.isLessThanOrEqualTo(180),
                              ).annotate({
                                description:
                                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                              }),
                              timestamp: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(2),
                                  Schema.isLessThanOrEqualTo(4102448400000),
                                ).annotate({
                                  description:
                                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                }),
                              ),
                            }).annotate({
                              description: 'HERE Tracking estimate of more correct position.',
                            }),
                          ),
                          reason: Schema.String.annotate({
                            description: 'Reason why position was considered to be an outlier.',
                          }),
                        }).annotate({
                          description:
                            'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                        }),
                      ),
                    }).annotate({
                      description:
                        'Values computed by HERE Tracking based on other data available.',
                    }),
                  ),
                  iccid: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 18, {
                        expected: 'a string of at least 18 characters',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 22, {
                        expected: 'a string of at most 22 characters',
                      }),
                    ).annotate({
                      description: 'SIM card integrated circuit card identifier (ICCID)',
                    }),
                  ),
                  imsi: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^[0-9]{1,15}$/)).annotate({
                      description: "The IMSI of the device's SIM card.\n",
                      jsonSchemaExamples: ['123456789012345'],
                    }),
                  ),
                  mode: Schema.optionalKey(
                    Schema.Literals(['unknown', 'normal', 'flight', 'transport', 'sleep']).annotate(
                      {
                        description:
                          "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                      },
                    ),
                  ),
                  phoneNumber: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/)).annotate({
                      description:
                        'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                      jsonSchemaExamples: ['+491234567890'],
                    }),
                  ),
                  reportedSensorData: Schema.optionalKey(
                    Schema.Struct({
                      accelerationG: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(-100),
                          Schema.isLessThanOrEqualTo(100),
                        ).annotate({ description: 'A g-force value of acceleration.' }),
                      ),
                      batteryIsCharging: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'True if device battery is charging.',
                        }),
                      ),
                      batteryLevel: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(100),
                        ).annotate({ description: 'A value of percentage battery level.' }),
                      ),
                      deviceIsAttached: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'True if device is attached to an object.',
                        }),
                      ),
                      deviceIsStationary: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: "True if device hasn't detected movement.",
                        }),
                      ),
                      deviceIsTampered: Schema.optionalKey(
                        Schema.Boolean.annotate({ description: 'True if device is tampered.' }),
                      ),
                      pressureHpa: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(300),
                          Schema.isLessThanOrEqualTo(1500),
                        ).annotate({ description: 'A value of pressure in hectopascal.' }),
                      ),
                      relativeHumidity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(100),
                        ).annotate({ description: 'A value of relative humidity in percent.' }),
                      ),
                      temperatureC: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(-70),
                          Schema.isLessThanOrEqualTo(100),
                        ).annotate({ description: 'A value of temperature in celcius.' }),
                      ),
                      tiltDegree: Schema.optionalKey(
                        Schema.Number.annotate({ description: 'A value of tilt in degrees.' }),
                      ),
                    }).annotate({
                      description: 'The last known device sensor data reported by the device.\n',
                    }),
                  ),
                  stateVersion: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description:
                        'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                    }),
                  ),
                }).annotate({
                  description:
                    'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                }),
              ),
              timestamp: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(2),
                  Schema.isLessThanOrEqualTo(4102448400000),
                ).annotate({
                  description:
                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
                }),
              ),
            }).annotate({
              description:
                'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
            }),
          ),
        }).annotate({ description: 'The data that Shadows persists for each device.\n' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShadowsV2TrackingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ),
          ),
          trackingId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
          desired: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          reported: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShadowsV2TrackingIdState: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trackingId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
          appId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ),
          ),
          state: Schema.Literals(['desired', 'reported']),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            payload: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
              }),
            ),
            system: Schema.Struct({
              detectOutliers: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'A boolean value that sets outlier detection on or off',
                }),
              ),
              disableTracking: Schema.optionalKey(
                Schema.Struct({
                  periods: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        begin: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(2),
                            Schema.isLessThanOrEqualTo(4102448400000),
                          ).annotate({
                            description:
                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                          }),
                        ),
                        end: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(2),
                            Schema.isLessThanOrEqualTo(4102448400000),
                          ).annotate({
                            description:
                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                          }),
                        ),
                      }),
                    )
                      .check(Schema.isMinLength(0), Schema.isMaxLength(1))
                      .annotate({
                        description:
                          'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                      }),
                  ),
                  position: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal('all').annotate({
                        description:
                          'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                      }),
                      Schema.Array(
                        Schema.Literals([
                          'bt',
                          'country',
                          'gsm',
                          'wcdma',
                          'tdscdma',
                          'lte',
                          'cdma',
                          'wlan',
                          'gps',
                        ]).annotate({
                          description:
                            'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                        }),
                      ).check(Schema.isMinLength(1)),
                      Schema.Literal('').annotate({
                        description:
                          'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                      }),
                    ]).annotate({ description: 'Define position methods to be disabled' }),
                  ),
                  sensors: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal('all').annotate({
                        description:
                          'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                      }),
                      Schema.Array(
                        Schema.Literals([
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
                        ]).annotate({
                          description:
                            'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                        }),
                      ).check(Schema.isMinLength(1)),
                      Schema.Literal('').annotate({
                        description:
                          'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                      }),
                    ]).annotate({ description: 'Define sensors to be disabled' }),
                  ),
                }).annotate({
                  description:
                    'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                }),
              ),
              lastModifiedGeofenceTimestamp: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(4102448400000),
              ).annotate({
                description:
                  "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
              }),
              rate: Schema.optionalKey(
                Schema.Struct({
                  distanceM: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description:
                        'Send an update if the device has moved farther than the specified distance in meters',
                    }),
                  ),
                  sampleMs: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description: 'The rate at which to sample signals in milliseconds',
                    }),
                  ),
                  sendMs: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description: 'The rate at which to send sample results in milliseconds',
                    }),
                  ),
                }).annotate({
                  description:
                    'This can be used to specify the rates at which the device performs certain tasks.',
                }),
              ),
              sensorAlarmConfig: Schema.Struct({
                alertAccelerationGMax: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'An upper threshold value for acceleration in g-forces.',
                  }),
                ),
                alertAccelerationGMin: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'A lower threshold value for acceleration in g-forces.',
                  }),
                ),
                alertBatteryLevelPMax: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'An upper threshold value for battery level percentage.',
                  }),
                ),
                alertBatteryLevelPMin: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'A lower threshold value for battery level percentage.',
                  }),
                ),
                alertPressureHpaMax: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'An upper threshold value for pressure in hectopascals.',
                  }),
                ),
                alertPressureHpaMin: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'A lower threshold value for pressure in hectopascals.',
                  }),
                ),
                alertRelativeHumidityMax: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'An upper threshold value for relative humidity percentage.',
                  }),
                ),
                alertRelativeHumidityMin: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'A lower threshold value for relative humidity percentage.',
                  }),
                ),
                alertTemperatureCMax: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'An upper threshold value for temperature in degrees Celsius.',
                  }),
                ),
                alertTemperatureCMin: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'A lower threshold value for temperature in degrees Celsius.',
                  }),
                ),
                alertTiltDegreeMax: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'An upper threshold value for tilt in degrees.',
                  }),
                ),
                alertTiltDegreeMin: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'A lower threshold value for tilt in degrees.',
                  }),
                ),
                isAttachAlertEnabled: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({ description: 'True if attach sensor alert in device is enabled.' }),
                isTamperAlertEnabled: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({ description: 'True if tamper sensor alert in device is enabled.' }),
              }).annotate({ description: 'The device sensors alarm configuration.\n' }),
              sensorLoggingConfigurations: Schema.optionalKey(
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      samplingFrequency: Schema.optionalKey(
                        Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
                          description:
                            'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                        }),
                      ),
                      type: Schema.Literals([
                        'acceleration',
                        'pressure',
                        'temperature',
                        'humidity',
                        'gnss',
                      ]).annotate({ description: 'Type of single sensor logging configuration' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['samplingFrequency', 'type'].includes(key),
                      ),
                    ),
                  ),
                )
                  .check(Schema.isMinLength(0), Schema.isMaxLength(5))
                  .annotate({
                    description: 'An array of objects that holds sensor logging configurations',
                  }),
              ),
              sensorLoggingEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Flag that sets sensor logging on or off' }),
              ),
              stateVersion: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
              ).annotate({
                description:
                  'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
              }),
              syncGeofences: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'A boolean value that sets efficient geofencing on or off',
                }),
              ),
              wlanConfigurations: Schema.optionalKey(
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      password: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 8, {
                            expected: 'a string of at least 8 characters',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 63, {
                            expected: 'a string of at most 63 characters',
                          }),
                        ).annotate({
                          description:
                            "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                        }),
                      ),
                      securityMode: Schema.Literals(['none', 'wpa2psk']).annotate({
                        description: 'Selected security mode',
                      }),
                      ssid: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 32, {
                          expected: 'a string of at most 32 characters',
                        }),
                      ).annotate({
                        description:
                          'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                      }),
                      ssidIsHidden: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Flag that informs if SSID is hidden',
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['password', 'securityMode', 'ssid', 'ssidIsHidden'].includes(key),
                      ),
                    ),
                  ),
                )
                  .check(Schema.isMinLength(0), Schema.isMaxLength(10))
                  .annotate({ description: 'An array of objects that holds wlan configurations' }),
              ),
              wlanConnectivityEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'A boolean value that sets wlan connectivity on or off',
                }),
              ),
            }).annotate({ description: 'Contains device configuration settings.\n' }),
            timestamp: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(2),
                Schema.isLessThanOrEqualTo(4102448400000),
              ).annotate({
                description:
                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
              }),
            ),
          }).annotate({ description: 'The desired shadow of the device.\n' }),
          Schema.Struct({
            payload: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
              }),
            ),
            position: Schema.optionalKey(
              Schema.Struct({
                accuracy: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                }),
                alt: Schema.optionalKey(
                  Schema.Number.annotate({
                    description:
                      'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                  }),
                ),
                altaccuracy: Schema.optionalKey(
                  Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                    description:
                      "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                  }),
                ),
                confidence: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(50),
                    Schema.isLessThanOrEqualTo(95),
                  ).annotate({
                    description:
                      'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                  }),
                ),
                floor: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.String.annotate({ description: 'The building id' }),
                    level: Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(-999),
                      Schema.isLessThanOrEqualTo(999),
                    ).annotate({ description: 'The floor in the building in integer format' }),
                    name: Schema.String.annotate({ description: 'The building name' }),
                  }).annotate({ description: 'The building where the measurements were taken' }),
                ),
                heading: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(359),
                  ).annotate({
                    description:
                      'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                  }),
                ),
                lat: Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(-90),
                  Schema.isLessThanOrEqualTo(90),
                ).annotate({
                  description:
                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                }),
                lng: Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(-180),
                  Schema.isLessThanOrEqualTo(180),
                ).annotate({
                  description:
                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                }),
                satellitecount: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1),
                    Schema.isLessThanOrEqualTo(50),
                  ).annotate({
                    description:
                      "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                  }),
                ),
                speed: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                    description:
                      'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                  }),
                ),
                timestamp: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(2),
                    Schema.isLessThanOrEqualTo(4102448400000),
                  ).annotate({ description: 'Timestamp of the position' }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                  }),
                ),
                wlancount: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1),
                    Schema.isLessThanOrEqualTo(254),
                  ).annotate({
                    description:
                      "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                  }),
                ),
              }).annotate({ description: 'The device location' }),
            ),
            system: Schema.optionalKey(
              Schema.Struct({
                client: Schema.optionalKey(
                  Schema.Struct({
                    accelerometerSensorRange: Schema.optionalKey(
                      Schema.Array(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(-1000),
                          Schema.isLessThanOrEqualTo(1000),
                        ),
                      )
                        .check(Schema.isMaxLength(5))
                        .annotate({
                          description:
                            'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                        }),
                    ),
                    diagnosticscode: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'Device diagnostics code.' }),
                    ),
                    diskquota: Schema.optionalKey(
                      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                        description: 'Available disk quota in kilobytes.',
                      }),
                    ),
                    firmware: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 150, {
                          expected: 'a string of at most 150 characters',
                        }),
                      ).annotate({ description: 'Device firmware version information' }),
                    ),
                    hasAccelerometerSensor: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'True if a device has a sensor to measure acceleration.',
                      }),
                    ),
                    hasAttachSensor: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                      }),
                    ),
                    hasHumiditySensor: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'True if a device has a sensor to measure humidity.',
                      }),
                    ),
                    hasNoBattery: Schema.optionalKey(
                      Schema.Boolean.annotate({ description: 'False if a device has a battery.' }),
                    ),
                    hasPressureSensor: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'True if a device has a sensor to measure pressure.',
                      }),
                    ),
                    hasTamperSensor: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'True if a device has a sensor to detect if device is disassembled.',
                      }),
                    ),
                    hasTemperatureSensor: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'True if a device has a sensor to measure temperature.',
                      }),
                    ),
                    homenetwork: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          mcc: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(200),
                              Schema.isLessThanOrEqualTo(999),
                            ).annotate({ description: 'Mobile Country Code' }),
                          ),
                          mnc: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(999),
                            ).annotate({ description: 'Mobile Network Code' }),
                          ),
                          nid: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(65535),
                            ).annotate({ description: 'Network Id, NID' }),
                          ),
                          sid: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(1),
                              Schema.isLessThanOrEqualTo(32767),
                            ).annotate({ description: 'System Id, SID' }),
                          ),
                        }).annotate({
                          description:
                            'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                        }),
                      )
                        .check(Schema.isMaxLength(2))
                        .annotate({
                          description:
                            'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                        }),
                    ),
                    manufacturer: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 2, {
                          expected: 'a string of at least 2 characters',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 50, {
                          expected: 'a string of at most 50 characters',
                        }),
                      ).annotate({ description: 'Manufacturer of the device (hardware)' }),
                    ),
                    model: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 50, {
                          expected: 'a string of at most 50 characters',
                        }),
                      ).annotate({ description: 'Model of the device (hardware)' }),
                    ),
                    modules: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          firmwareVersion: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 3, {
                                expected: 'a string of at least 3 characters',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 60, {
                                expected: 'a string of at most 60 characters',
                              }),
                            ).annotate({ description: 'Installed firmware version' }),
                          ),
                          manufacturer: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 2, {
                                expected: 'a string of at least 2 characters',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 50, {
                                expected: 'a string of at most 50 characters',
                              }),
                            ).annotate({ description: 'Manufacturer name' }),
                          ),
                          model: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 1, {
                                expected: 'a string of at least 1 character',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 50, {
                                expected: 'a string of at most 50 characters',
                              }),
                            ).annotate({ description: 'Model or chip name' }),
                          ),
                        }).annotate({ description: 'Software information of an updateable chip.' }),
                      )
                        .check(Schema.isMaxLength(10))
                        .annotate({ description: 'Software information of all updateable chips.' }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 3, {
                          expected: 'a string of at least 3 characters',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 50, {
                          expected: 'a string of at most 50 characters',
                        }),
                      ).annotate({
                        description: 'Name of the client software accessing the HERE API',
                      }),
                    ),
                    platform: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 3, {
                          expected: 'a string of at least 3 characters',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 50, {
                          expected: 'a string of at most 50 characters',
                        }),
                      ).annotate({
                        description:
                          'Software platform information of the device, for example operating system name and version.',
                      }),
                    ),
                    version: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 3, {
                          expected: 'a string of at least 3 characters',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 60, {
                          expected: 'a string of at most 60 characters',
                        }),
                      ).annotate({
                        description:
                          'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                      }),
                    ),
                  }).annotate({
                    description: 'Information about the client device.\n',
                    jsonSchemaExamples: [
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
                computed: Schema.optionalKey(
                  Schema.Struct({
                    lastMovedTimestamp: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                      }),
                    ),
                    moving: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                      }),
                    ),
                    online: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                      }),
                    ),
                    outlier: Schema.optionalKey(
                      Schema.Struct({
                        correctedPosition: Schema.optionalKey(
                          Schema.Struct({
                            accuracy: Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                            ).annotate({
                              description:
                                "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                            }),
                            lat: Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(-90),
                              Schema.isLessThanOrEqualTo(90),
                            ).annotate({
                              description:
                                'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                            }),
                            lng: Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(-180),
                              Schema.isLessThanOrEqualTo(180),
                            ).annotate({
                              description:
                                'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                            }),
                            timestamp: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(2),
                                Schema.isLessThanOrEqualTo(4102448400000),
                              ).annotate({
                                description:
                                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                              }),
                            ),
                          }).annotate({
                            description: 'HERE Tracking estimate of more correct position.',
                          }),
                        ),
                        reason: Schema.String.annotate({
                          description: 'Reason why position was considered to be an outlier.',
                        }),
                      }).annotate({
                        description:
                          'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                      }),
                    ),
                  }).annotate({
                    description: 'Values computed by HERE Tracking based on other data available.',
                  }),
                ),
                iccid: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 18, {
                      expected: 'a string of at least 18 characters',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 22, {
                      expected: 'a string of at most 22 characters',
                    }),
                  ).annotate({
                    description: 'SIM card integrated circuit card identifier (ICCID)',
                  }),
                ),
                imsi: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^[0-9]{1,15}$/)).annotate({
                    description: "The IMSI of the device's SIM card.\n",
                    jsonSchemaExamples: ['123456789012345'],
                  }),
                ),
                mode: Schema.optionalKey(
                  Schema.Literals(['unknown', 'normal', 'flight', 'transport', 'sleep']).annotate({
                    description:
                      "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                  }),
                ),
                phoneNumber: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/)).annotate({
                    description:
                      'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                    jsonSchemaExamples: ['+491234567890'],
                  }),
                ),
                reportedSensorData: Schema.optionalKey(
                  Schema.Struct({
                    accelerationG: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(-100),
                        Schema.isLessThanOrEqualTo(100),
                      ).annotate({ description: 'A g-force value of acceleration.' }),
                    ),
                    batteryIsCharging: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'True if device battery is charging.',
                      }),
                    ),
                    batteryLevel: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(100),
                      ).annotate({ description: 'A value of percentage battery level.' }),
                    ),
                    deviceIsAttached: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'True if device is attached to an object.',
                      }),
                    ),
                    deviceIsStationary: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: "True if device hasn't detected movement.",
                      }),
                    ),
                    deviceIsTampered: Schema.optionalKey(
                      Schema.Boolean.annotate({ description: 'True if device is tampered.' }),
                    ),
                    pressureHpa: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(300),
                        Schema.isLessThanOrEqualTo(1500),
                      ).annotate({ description: 'A value of pressure in hectopascal.' }),
                    ),
                    relativeHumidity: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(100),
                      ).annotate({ description: 'A value of relative humidity in percent.' }),
                    ),
                    temperatureC: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(-70),
                        Schema.isLessThanOrEqualTo(100),
                      ).annotate({ description: 'A value of temperature in celcius.' }),
                    ),
                    tiltDegree: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'A value of tilt in degrees.' }),
                    ),
                  }).annotate({
                    description: 'The last known device sensor data reported by the device.\n',
                  }),
                ),
                stateVersion: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                    description:
                      'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                  }),
                ),
              }).annotate({
                description:
                  'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
              }),
            ),
            timestamp: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(2),
                Schema.isLessThanOrEqualTo(4102448400000),
              ).annotate({
                description:
                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
              }),
            ),
          }).annotate({
            description:
              'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
          }),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShadowsV2TrackingIdStateSelector: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trackingId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
          appId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ),
          ),
          state: Schema.Literals(['desired', 'reported']),
          selector: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Union([Schema.Struct({}), Schema.Array(Schema.Unknown)])),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShadowsV4: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            }),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          sort: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(trackingId|reported.timestamp|desired.timestamp):(asc|desc)$/),
            ),
          ),
          bbox: Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(
                Schema.isGreaterThanOrEqualTo(-180),
                Schema.isLessThanOrEqualTo(180),
              ).annotate({
                description: 'Latitude and longitude of Northwest and Southeast corners.',
              }),
            ).check(Schema.isBetweenLength(4, 4)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            count: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({ description: 'Number of items returned in the response' }),
            items: Schema.Array(
              Schema.Struct({
                appId: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 8, {
                      expected: 'a string of at least 8 characters',
                    }),
                  ).annotate({
                    description:
                      'Virtual device application ID, only present when the device is virtual',
                  }),
                ),
                externalId: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({
                    description:
                      'Virtual device external ID, only present when the device is virtual',
                  }),
                ),
                shadow: Schema.Struct({
                  desired: Schema.Struct({
                    payload: Schema.optionalKey(
                      Schema.Struct({}).annotate({
                        description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
                      }),
                    ),
                    system: Schema.Struct({
                      detectOutliers: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'A boolean value that sets outlier detection on or off',
                        }),
                      ),
                      disableTracking: Schema.optionalKey(
                        Schema.Struct({
                          periods: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                begin: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ).annotate({
                                    description:
                                      'Begin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                  }),
                                ),
                                end: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ).annotate({
                                    description:
                                      'End time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                  }),
                                ),
                              }),
                            )
                              .check(Schema.isMinLength(0), Schema.isMaxLength(1))
                              .annotate({
                                description:
                                  'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                              }),
                          ),
                          position: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal('all').annotate({
                                description:
                                  'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                              }),
                              Schema.Array(
                                Schema.Literals([
                                  'bt',
                                  'country',
                                  'gsm',
                                  'wcdma',
                                  'tdscdma',
                                  'lte',
                                  'cdma',
                                  'wlan',
                                  'gps',
                                ]).annotate({
                                  description:
                                    'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                }),
                              ).check(Schema.isMinLength(1)),
                              Schema.Literal('').annotate({
                                description:
                                  'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                              }),
                            ]).annotate({ description: 'Define position methods to be disabled' }),
                          ),
                          sensors: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal('all').annotate({
                                description:
                                  'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                              }),
                              Schema.Array(
                                Schema.Literals([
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
                                ]).annotate({
                                  description:
                                    'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                }),
                              ).check(Schema.isMinLength(1)),
                              Schema.Literal('').annotate({
                                description:
                                  'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                              }),
                            ]).annotate({ description: 'Define sensors to be disabled' }),
                          ),
                        }).annotate({
                          description:
                            'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                        }),
                      ),
                      lastModifiedGeofenceTimestamp: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          "The time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                      }),
                      rate: Schema.optionalKey(
                        Schema.Struct({
                          distanceM: Schema.optionalKey(
                            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                              description:
                                'Send an update if the device has moved farther than the specified distance in meters',
                            }),
                          ),
                          sampleMs: Schema.optionalKey(
                            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                              description: 'The rate at which to sample signals in milliseconds',
                            }),
                          ),
                          sendMs: Schema.optionalKey(
                            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                              description:
                                'The rate at which to send sample results in milliseconds',
                            }),
                          ),
                        }).annotate({
                          description:
                            'This can be used to specify the rates at which the device performs certain tasks.',
                        }),
                      ),
                      sensorAlarmConfig: Schema.Struct({
                        alertAccelerationGMax: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'An upper threshold value for acceleration in g-forces.',
                          }),
                        ),
                        alertAccelerationGMin: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'A lower threshold value for acceleration in g-forces.',
                          }),
                        ),
                        alertBatteryLevelPMax: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'An upper threshold value for battery level percentage.',
                          }),
                        ),
                        alertBatteryLevelPMin: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'A lower threshold value for battery level percentage.',
                          }),
                        ),
                        alertPressureHpaMax: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'An upper threshold value for pressure in hectopascals.',
                          }),
                        ),
                        alertPressureHpaMin: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'A lower threshold value for pressure in hectopascals.',
                          }),
                        ),
                        alertRelativeHumidityMax: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'An upper threshold value for relative humidity percentage.',
                          }),
                        ),
                        alertRelativeHumidityMin: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'A lower threshold value for relative humidity percentage.',
                          }),
                        ),
                        alertTemperatureCMax: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'An upper threshold value for temperature in degrees Celsius.',
                          }),
                        ),
                        alertTemperatureCMin: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'A lower threshold value for temperature in degrees Celsius.',
                          }),
                        ),
                        alertTiltDegreeMax: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'An upper threshold value for tilt in degrees.',
                          }),
                        ),
                        alertTiltDegreeMin: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'A lower threshold value for tilt in degrees.',
                          }),
                        ),
                        isAttachAlertEnabled: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(false)),
                        ).annotate({
                          description: 'True if attach sensor alert in device is enabled.',
                        }),
                        isTamperAlertEnabled: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(false)),
                        ).annotate({
                          description: 'True if tamper sensor alert in device is enabled.',
                        }),
                      }).annotate({ description: 'The device sensors alarm configuration.\n' }),
                      sensorLoggingConfigurations: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              samplingFrequency: Schema.optionalKey(
                                Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
                                  description:
                                    'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                                }),
                              ),
                              type: Schema.Literals([
                                'acceleration',
                                'pressure',
                                'temperature',
                                'humidity',
                                'gnss',
                              ]).annotate({
                                description: 'Type of single sensor logging configuration',
                              }),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['samplingFrequency', 'type'].includes(key),
                              ),
                            ),
                          ),
                        )
                          .check(Schema.isMinLength(0), Schema.isMaxLength(5))
                          .annotate({
                            description:
                              'An array of objects that holds sensor logging configurations',
                          }),
                      ),
                      sensorLoggingEnabled: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Flag that sets sensor logging on or off',
                        }),
                      ),
                      stateVersion: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0),
                      ).annotate({
                        description:
                          'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                      }),
                      syncGeofences: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'A boolean value that sets efficient geofencing on or off',
                        }),
                      ),
                      wlanConfigurations: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              password: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 8, {
                                    expected: 'a string of at least 8 characters',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 63, {
                                    expected: 'a string of at most 63 characters',
                                  }),
                                ).annotate({
                                  description:
                                    "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                                }),
                              ),
                              securityMode: Schema.Literals(['none', 'wpa2psk']).annotate({
                                description: 'Selected security mode',
                              }),
                              ssid: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 32, {
                                  expected: 'a string of at most 32 characters',
                                }),
                              ).annotate({
                                description:
                                  'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                              }),
                              ssidIsHidden: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: 'Flag that informs if SSID is hidden',
                                }),
                              ),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['password', 'securityMode', 'ssid', 'ssidIsHidden'].includes(key),
                              ),
                            ),
                          ),
                        )
                          .check(Schema.isMinLength(0), Schema.isMaxLength(10))
                          .annotate({
                            description: 'An array of objects that holds wlan configurations',
                          }),
                      ),
                      wlanConnectivityEnabled: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'A boolean value that sets wlan connectivity on or off',
                        }),
                      ),
                    }).annotate({ description: 'Contains device configuration settings.\n' }),
                    timestamp: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description: 'The time of the last update to the desired shadow.\n',
                      }),
                    ),
                  }).annotate({ description: 'The desired shadow of the device.\n' }),
                  reported: Schema.Struct({
                    payload: Schema.optionalKey(
                      Schema.Struct({}).annotate({
                        description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
                      }),
                    ),
                    position: Schema.optionalKey(
                      Schema.Struct({
                        accuracy: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                          description:
                            "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                        }),
                        alt: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                          }),
                        ),
                        altaccuracy: Schema.optionalKey(
                          Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                            description:
                              "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                          }),
                        ),
                        confidence: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(50),
                            Schema.isLessThanOrEqualTo(95),
                          ).annotate({
                            description:
                              'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                          }),
                        ),
                        floor: Schema.optionalKey(
                          Schema.Struct({
                            id: Schema.String.annotate({ description: 'The building id' }),
                            level: Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(-999),
                              Schema.isLessThanOrEqualTo(999),
                            ).annotate({
                              description: 'The floor in the building in integer format',
                            }),
                            name: Schema.String.annotate({ description: 'The building name' }),
                          }).annotate({
                            description: 'The building where the measurements were taken',
                          }),
                        ),
                        heading: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(359),
                          ).annotate({
                            description:
                              'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                          }),
                        ),
                        lat: Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(-90),
                          Schema.isLessThanOrEqualTo(90),
                        ).annotate({
                          description:
                            'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                        }),
                        lng: Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(-180),
                          Schema.isLessThanOrEqualTo(180),
                        ).annotate({
                          description:
                            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                        }),
                        satellitecount: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1),
                            Schema.isLessThanOrEqualTo(50),
                          ).annotate({
                            description:
                              "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                          }),
                        ),
                        speed: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                          ).annotate({
                            description:
                              'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                          }),
                        ),
                        timestamp: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({ description: 'Timestamp of the position' }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                          }),
                        ),
                        wlancount: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1),
                            Schema.isLessThanOrEqualTo(254),
                          ).annotate({
                            description:
                              "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                          }),
                        ),
                      }).annotate({ description: 'The device location' }),
                    ),
                    system: Schema.optionalKey(
                      Schema.Struct({
                        client: Schema.optionalKey(
                          Schema.Struct({
                            accelerometerSensorRange: Schema.optionalKey(
                              Schema.Array(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(-1000),
                                  Schema.isLessThanOrEqualTo(1000),
                                ),
                              )
                                .check(Schema.isMaxLength(5))
                                .annotate({
                                  description:
                                    'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                                }),
                            ),
                            diagnosticscode: Schema.optionalKey(
                              Schema.Number.annotate({ description: 'Device diagnostics code.' }),
                            ),
                            diskquota: Schema.optionalKey(
                              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                                description: 'Available disk quota in kilobytes.',
                              }),
                            ),
                            firmware: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 150, {
                                  expected: 'a string of at most 150 characters',
                                }),
                              ).annotate({ description: 'Device firmware version information' }),
                            ),
                            hasAccelerometerSensor: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'True if a device has a sensor to measure acceleration.',
                              }),
                            ),
                            hasAttachSensor: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                              }),
                            ),
                            hasHumiditySensor: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'True if a device has a sensor to measure humidity.',
                              }),
                            ),
                            hasNoBattery: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'False if a device has a battery.',
                              }),
                            ),
                            hasPressureSensor: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'True if a device has a sensor to measure pressure.',
                              }),
                            ),
                            hasTamperSensor: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'True if a device has a sensor to detect if device is disassembled.',
                              }),
                            ),
                            hasTemperatureSensor: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'True if a device has a sensor to measure temperature.',
                              }),
                            ),
                            homenetwork: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  mcc: Schema.optionalKey(
                                    Schema.Number.check(
                                      Schema.isInt(),
                                      Schema.isGreaterThanOrEqualTo(200),
                                      Schema.isLessThanOrEqualTo(999),
                                    ).annotate({ description: 'Mobile Country Code' }),
                                  ),
                                  mnc: Schema.optionalKey(
                                    Schema.Number.check(
                                      Schema.isInt(),
                                      Schema.isGreaterThanOrEqualTo(0),
                                      Schema.isLessThanOrEqualTo(999),
                                    ).annotate({ description: 'Mobile Network Code' }),
                                  ),
                                  nid: Schema.optionalKey(
                                    Schema.Number.check(
                                      Schema.isInt(),
                                      Schema.isGreaterThanOrEqualTo(0),
                                      Schema.isLessThanOrEqualTo(65535),
                                    ).annotate({ description: 'Network Id, NID' }),
                                  ),
                                  sid: Schema.optionalKey(
                                    Schema.Number.check(
                                      Schema.isInt(),
                                      Schema.isGreaterThanOrEqualTo(1),
                                      Schema.isLessThanOrEqualTo(32767),
                                    ).annotate({ description: 'System Id, SID' }),
                                  ),
                                }).annotate({
                                  description:
                                    'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                                }),
                              )
                                .check(Schema.isMaxLength(2))
                                .annotate({
                                  description:
                                    'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                                }),
                            ),
                            manufacturer: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 2, {
                                  expected: 'a string of at least 2 characters',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 50, {
                                  expected: 'a string of at most 50 characters',
                                }),
                              ).annotate({ description: 'Manufacturer of the device (hardware)' }),
                            ),
                            model: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 50, {
                                  expected: 'a string of at most 50 characters',
                                }),
                              ).annotate({ description: 'Model of the device (hardware)' }),
                            ),
                            modules: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  firmwareVersion: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length >= 3, {
                                        expected: 'a string of at least 3 characters',
                                      }),
                                      Schema.makeFilter((input) => [...input].length <= 60, {
                                        expected: 'a string of at most 60 characters',
                                      }),
                                    ).annotate({ description: 'Installed firmware version' }),
                                  ),
                                  manufacturer: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length >= 2, {
                                        expected: 'a string of at least 2 characters',
                                      }),
                                      Schema.makeFilter((input) => [...input].length <= 50, {
                                        expected: 'a string of at most 50 characters',
                                      }),
                                    ).annotate({ description: 'Manufacturer name' }),
                                  ),
                                  model: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length >= 1, {
                                        expected: 'a string of at least 1 character',
                                      }),
                                      Schema.makeFilter((input) => [...input].length <= 50, {
                                        expected: 'a string of at most 50 characters',
                                      }),
                                    ).annotate({ description: 'Model or chip name' }),
                                  ),
                                }).annotate({
                                  description: 'Software information of an updateable chip.',
                                }),
                              )
                                .check(Schema.isMaxLength(10))
                                .annotate({
                                  description: 'Software information of all updateable chips.',
                                }),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 3, {
                                  expected: 'a string of at least 3 characters',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 50, {
                                  expected: 'a string of at most 50 characters',
                                }),
                              ).annotate({
                                description: 'Name of the client software accessing the HERE API',
                              }),
                            ),
                            platform: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 3, {
                                  expected: 'a string of at least 3 characters',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 50, {
                                  expected: 'a string of at most 50 characters',
                                }),
                              ).annotate({
                                description:
                                  'Software platform information of the device, for example operating system name and version.',
                              }),
                            ),
                            version: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 3, {
                                  expected: 'a string of at least 3 characters',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 60, {
                                  expected: 'a string of at most 60 characters',
                                }),
                              ).annotate({
                                description:
                                  'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                              }),
                            ),
                          }).annotate({
                            description: 'Information about the client device.\n',
                            jsonSchemaExamples: [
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
                        computed: Schema.optionalKey(
                          Schema.Struct({
                            lastMovedTimestamp: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({
                                description:
                                  'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                              }),
                            ),
                            moving: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                              }),
                            ),
                            online: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                              }),
                            ),
                            outlier: Schema.optionalKey(
                              Schema.Struct({
                                correctedPosition: Schema.optionalKey(
                                  Schema.Struct({
                                    accuracy: Schema.Number.check(
                                      Schema.isGreaterThanOrEqualTo(0),
                                    ).annotate({
                                      description:
                                        "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                    }),
                                    lat: Schema.Number.check(
                                      Schema.isGreaterThanOrEqualTo(-90),
                                      Schema.isLessThanOrEqualTo(90),
                                    ).annotate({
                                      description:
                                        'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                    }),
                                    lng: Schema.Number.check(
                                      Schema.isGreaterThanOrEqualTo(-180),
                                      Schema.isLessThanOrEqualTo(180),
                                    ).annotate({
                                      description:
                                        'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                    }),
                                    timestamp: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                        ),
                                      ).annotate({
                                        description: 'Timestamp for the corrected position',
                                      }),
                                    ),
                                  }).annotate({
                                    description: 'HERE Tracking estimate of more correct position.',
                                  }),
                                ),
                                reason: Schema.String.annotate({
                                  description:
                                    'Reason why position was considered to be an outlier.',
                                }),
                              }).annotate({
                                description:
                                  'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                              }),
                            ),
                          }).annotate({
                            description:
                              'Values computed by HERE Tracking based on other data available.',
                          }),
                        ),
                        iccid: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 18, {
                              expected: 'a string of at least 18 characters',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 22, {
                              expected: 'a string of at most 22 characters',
                            }),
                          ).annotate({
                            description: 'SIM card integrated circuit card identifier (ICCID)',
                          }),
                        ),
                        imsi: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^[0-9]{1,15}$/)).annotate({
                            description: "The IMSI of the device's SIM card.\n",
                            jsonSchemaExamples: ['123456789012345'],
                          }),
                        ),
                        mode: Schema.optionalKey(
                          Schema.Literals([
                            'unknown',
                            'normal',
                            'flight',
                            'transport',
                            'sleep',
                          ]).annotate({
                            description:
                              "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                          }),
                        ),
                        phoneNumber: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/)).annotate({
                            description:
                              'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                            jsonSchemaExamples: ['+491234567890'],
                          }),
                        ),
                        reportedSensorData: Schema.optionalKey(
                          Schema.Struct({
                            accelerationG: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(-100),
                                Schema.isLessThanOrEqualTo(100),
                              ).annotate({ description: 'A g-force value of acceleration.' }),
                            ),
                            batteryIsCharging: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'True if device battery is charging.',
                              }),
                            ),
                            batteryLevel: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(100),
                              ).annotate({ description: 'A value of percentage battery level.' }),
                            ),
                            deviceIsAttached: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'True if device is attached to an object.',
                              }),
                            ),
                            deviceIsStationary: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: "True if device hasn't detected movement.",
                              }),
                            ),
                            deviceIsTampered: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'True if device is tampered.',
                              }),
                            ),
                            pressureHpa: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(300),
                                Schema.isLessThanOrEqualTo(1500),
                              ).annotate({ description: 'A value of pressure in hectopascal.' }),
                            ),
                            relativeHumidity: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(100),
                              ).annotate({
                                description: 'A value of relative humidity in percent.',
                              }),
                            ),
                            temperatureC: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(-70),
                                Schema.isLessThanOrEqualTo(100),
                              ).annotate({ description: 'A value of temperature in celcius.' }),
                            ),
                            tiltDegree: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'A value of tilt in degrees.',
                              }),
                            ),
                          }).annotate({
                            description:
                              'The last known device sensor data reported by the device.\n',
                          }),
                        ),
                        stateVersion: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                          ).annotate({
                            description:
                              'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                      }),
                    ),
                    timestamp: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description: 'This describes when the reported measurements were taken.\n',
                      }),
                    ),
                  }).annotate({
                    description:
                      'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
                  }),
                }),
                trackingId: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({
                    description:
                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                  }),
                ),
              }),
            ),
            limit: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({ description: 'Maximum number of items as specified in request' }),
            nextPageToken: Schema.optionalKey(
              Schema.String.annotate({ description: 'Token to fetch the next page (if exists)' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['count', 'items', 'limit', 'nextPageToken'].includes(key),
            ),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
