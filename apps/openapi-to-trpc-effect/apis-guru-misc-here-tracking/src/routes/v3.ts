import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const v3Router = t.router({
  postV3: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          async: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          appId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The user's project appId. Used together with an external ID to identify the virtual device.",
            }),
          ),
          data: Schema.Array(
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
              scan: Schema.optionalKey(
                Schema.Struct({
                  bt: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        eddystoneId: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length === 24, {
                              expected: 'a string of 24 characters',
                            }),
                          ).annotate({
                            description:
                              'Full Identifier as Base64 string. A combination of 10-byte Namespace component and a 6-byte Instance component',
                          }),
                        ),
                        iBeaconId: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length === 28, {
                              expected: 'a string of 28 characters',
                            }),
                          ).annotate({
                            description:
                              'Full Identifier as Base64 string. A combination of 16-byte UUID + 2-byte major + 2-byte minor',
                          }),
                        ),
                        mac: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                            ),
                          ).annotate({
                            description:
                              'The MAC address of the Bluetooth access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. For privacy reasons positioning based on a single Bluetooth AP is not possible. There must be at least one other matching WLAN or Bluetooth access point. Either MAC, EddystoneId, or iBeaconId is required.',
                          }),
                        ),
                        rss: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(-128),
                          Schema.isLessThanOrEqualTo(0),
                        ).annotate({
                          description: 'Received signal strength (dBm) at the terminal',
                        }),
                        timestamp: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({ description: 'Time of the measurement (UTC)' }),
                        ),
                      }).annotate({
                        description:
                          'Bluetooth measurement. In addition to rss, one of mac, eddystoneId, or iBeaconId is required.',
                      }),
                    )
                      .check(Schema.isMaxLength(128))
                      .annotate({ description: 'Bluetooth access points' }),
                  ),
                  cdma: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        baselat: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(-90),
                            Schema.isLessThanOrEqualTo(90),
                          ).annotate({ description: 'Base station latitude (Optional)' }),
                        ),
                        baselng: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(-180),
                            Schema.isLessThanOrEqualTo(180),
                          ).annotate({ description: 'Base station longitude (Optional)' }),
                        ),
                        bsid: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(65535),
                        ).annotate({ description: 'Base Station ID, BID' }),
                        channel: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(2047),
                          ).annotate({
                            description:
                              'CDMA channel frequency (Optional, you must specify a value for this item when you specify a value for pnoffset)',
                          }),
                        ),
                        nid: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(65535),
                        ).annotate({ description: 'Network Id, NID' }),
                        nmr: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              bsid: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(65535),
                                ).annotate({ description: 'Base Station ID (Optional)' }),
                              ),
                              channel: Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(2047),
                              ).annotate({ description: 'CDMA channel frequency' }),
                              frequency: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(2047),
                                ).annotate({ description: "Deprecated. Use 'channel' instead." }),
                              ),
                              pilotpower: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(-142),
                                  Schema.isLessThanOrEqualTo(-49),
                                ).annotate({
                                  description:
                                    'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                                }),
                              ),
                              pnoffset: Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(511),
                              ).annotate({ description: 'Pseudonoise offset' }),
                            }).annotate({ description: 'CDMA Network measurement' }),
                          )
                            .check(Schema.isMaxLength(32))
                            .annotate({ description: 'CDMA Network measurements (Optional)' }),
                        ),
                        pilotpower: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(-142),
                            Schema.isLessThanOrEqualTo(-49),
                          ).annotate({
                            description:
                              'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                          }),
                        ),
                        pnoffset: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(511),
                          ).annotate({
                            description:
                              'Pseudonoise offset (Optional, you must specify a value for this item when you specify a value for channel)',
                          }),
                        ),
                        rz: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(4095),
                          ).annotate({ description: 'Registration zone (Optional)' }),
                        ),
                        sid: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1),
                          Schema.isLessThanOrEqualTo(32767),
                        ).annotate({ description: 'System Id, SID' }),
                        timestamp: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description: 'Time of the cell measurement (UTC) (Optional)',
                          }),
                        ),
                      }).annotate({ description: 'CDMA measurement' }),
                    )
                      .check(Schema.isMaxLength(16))
                      .annotate({ description: 'CDMA cells' }),
                  ),
                  country: Schema.optionalKey(
                    Schema.Struct({
                      mcc: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(200),
                        Schema.isLessThanOrEqualTo(999),
                      ).annotate({ description: 'Mobile Country Code' }),
                    }).annotate({
                      description:
                        'Indicates in which country the WLAN APs are located (in case cell data is not present in radio_observations)',
                    }),
                  ),
                  gps: Schema.optionalKey(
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
                        ).annotate({
                          description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                        }),
                      ),
                    }).annotate({
                      description:
                        "Optionally supply this to improve HERE Tracking's positioning service by\ncontributing the scan data along with a GPS position.\n",
                    }),
                  ),
                  gsm: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        bcch: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1023),
                          ).annotate({
                            description:
                              'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel) (Optional, you must specify a value for this item when you specify a value for bsic).',
                          }),
                        ),
                        bsic: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(63),
                          ).annotate({
                            description:
                              'Base Station Identity Code (for instance, color code) (Optional, you must specify a value for this item when you specify a value for bcch).',
                          }),
                        ),
                        cid: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(65535),
                        ).annotate({
                          description:
                            'Cell Identifier, 16 bits. Mcc+mnc+lac+cid uniquely identifies the GSM cell.',
                        }),
                        lac: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1),
                          Schema.isLessThanOrEqualTo(65535),
                        ).annotate({ description: 'Location Area Code' }),
                        mcc: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(200),
                          Schema.isLessThanOrEqualTo(999),
                        ).annotate({ description: 'Mobile Country Code' }),
                        mnc: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(999),
                        ).annotate({ description: 'Mobile Network Code' }),
                        nmr: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              bcch: Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(1023),
                              ).annotate({
                                description:
                                  'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel)',
                              }),
                              bsic: Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(63),
                              ).annotate({
                                description:
                                  'Base Station Identity Code (for instance, color code)',
                              }),
                              cid: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(65535),
                                ).annotate({ description: 'Cell Identifier (Optional)' }),
                              ),
                              lac: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(1),
                                  Schema.isLessThanOrEqualTo(65535),
                                ).annotate({ description: 'Location Area Code (Optional)' }),
                              ),
                              rxlevel: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(-110),
                                  Schema.isLessThanOrEqualTo(-25),
                                ).annotate({
                                  description:
                                    'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                                }),
                              ),
                            }).annotate({ description: 'GSM Network measurement' }),
                          )
                            .check(Schema.isMaxLength(16))
                            .annotate({ description: 'Network measurements (Optional)' }),
                        ),
                        rxlevel: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(-110),
                            Schema.isLessThanOrEqualTo(-25),
                          ).annotate({
                            description:
                              'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                          }),
                        ),
                        ta: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(63),
                          ).annotate({
                            description:
                              'Timing advance (Optional). Expressed in the units of GSM bits equaling to 48/13 μs ~ 1107 meters.',
                          }),
                        ),
                        timestamp: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description: 'Time of the cell measurement (UTC) (Optional)',
                          }),
                        ),
                      }).annotate({ description: 'GSM measurement' }),
                    )
                      .check(Schema.isMaxLength(16))
                      .annotate({ description: 'GSM cells (GERAN)' }),
                  ),
                  lte: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        cid: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(268435455),
                        ).annotate({
                          description:
                            'E-UTRA Cell Identifier, 28 bits (20 bits eNodeB and 8 bits Cell id). Mcc+mnc+cid uniquely identifies the LTE cell, tac is optional.',
                        }),
                        earfcn: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(65535),
                          ).annotate({
                            description:
                              'Evolved Absolute Radio Frequency Channel (Optional, you must specify a value for this item when you specify a value for pci)',
                          }),
                        ),
                        mcc: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(200),
                          Schema.isLessThanOrEqualTo(999),
                        ).annotate({ description: 'Mobile Country Code' }),
                        mnc: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(999),
                        ).annotate({ description: 'Mobile Network Code' }),
                        nmr: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              cid: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(268435455),
                                ).annotate({ description: 'E-UTRA Cell Identifier (Optional)' }),
                              ),
                              earfcn: Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(65535),
                              ).annotate({
                                description: 'Evolved Absolute Radio Frequency Channel',
                              }),
                              pci: Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(503),
                              ).annotate({ description: 'Physical Cell Identity' }),
                              rsrp: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(-140),
                                  Schema.isLessThanOrEqualTo(-44),
                                ).annotate({
                                  description:
                                    'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                                }),
                              ),
                              rsrq: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(-19.5),
                                  Schema.isLessThanOrEqualTo(-3),
                                ).annotate({
                                  description:
                                    'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                                }),
                              ),
                            }).annotate({ description: 'LTE Network measurement' }),
                          )
                            .check(Schema.isMaxLength(16))
                            .annotate({ description: 'Network measurements (Optional)' }),
                        ),
                        pci: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(503),
                          ).annotate({
                            description:
                              'Physical Cell Identity (Optional, you must specify a value for this item when you specify a value for earfcn)',
                          }),
                        ),
                        rsrp: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(-140),
                            Schema.isLessThanOrEqualTo(-44),
                          ).annotate({
                            description:
                              'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                          }),
                        ),
                        rsrq: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(-19.5),
                            Schema.isLessThanOrEqualTo(-3),
                          ).annotate({
                            description:
                              'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                          }),
                        ),
                        ta: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1282),
                          ).annotate({
                            description:
                              'Timing Advance (Optional). Expressed in the units of 16*Ts (16 Basic time units) = 16/(15000*2048) seconds ~ 156meters. For reference see TS 36.213 and 36.211.',
                          }),
                        ),
                        tac: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(65535),
                          ).annotate({ description: 'Tracking Area Code (Optional)' }),
                        ),
                        timestamp: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description: 'Time of the cell measurement (UTC) (Optional)',
                          }),
                        ),
                      }).annotate({ description: 'LTE measurement' }),
                    )
                      .check(Schema.isMaxLength(16))
                      .annotate({ description: 'LTE cells (E-UTRA, 4G)' }),
                  ),
                  tdscdma: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        cellparams: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(127),
                          ).annotate({
                            description:
                              'Cell Parameters ID (CDMA Spreading Code ID) (Optional, you must specify a value for this item when you specify a value for uarfcn).',
                          }),
                        ),
                        cid: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(268435455),
                        ).annotate({
                          description:
                            'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the TDSCDMA cell, lac is optional.',
                        }),
                        lac: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1),
                            Schema.isLessThanOrEqualTo(65535),
                          ).annotate({ description: 'Location Area Code (Optional)' }),
                        ),
                        mcc: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(200),
                          Schema.isLessThanOrEqualTo(999),
                        ).annotate({ description: 'Mobile Country Code' }),
                        mnc: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(999),
                        ).annotate({ description: 'Mobile Network Code' }),
                        nmr: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              cellparams: Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(127),
                              ).annotate({
                                description: 'Cell Parameters ID (CDMA Spreading Code ID)',
                              }),
                              cid: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(268435455),
                                ).annotate({ description: 'Cell Identifier (uc-id) (Optional)' }),
                              ),
                              pathloss: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(46),
                                  Schema.isLessThanOrEqualTo(158),
                                ).annotate({
                                  description:
                                    'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                                }),
                              ),
                              rscp: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(-120),
                                  Schema.isLessThanOrEqualTo(-25),
                                ).annotate({
                                  description:
                                    'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                                }),
                              ),
                              uarfcn: Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(16383),
                              ).annotate({
                                description: 'Carrier frequency of a UTRA-TDD Serving Cell',
                              }),
                            }).annotate({ description: 'TD-SCDMA Network measurement' }),
                          )
                            .check(Schema.isMaxLength(256))
                            .annotate({
                              description:
                                'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
                            }),
                        ),
                        pathloss: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(46),
                            Schema.isLessThanOrEqualTo(158),
                          ).annotate({
                            description:
                              'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                          }),
                        ),
                        rscp: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(-120),
                            Schema.isLessThanOrEqualTo(-25),
                          ).annotate({
                            description:
                              'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                          }),
                        ),
                        ta: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1530),
                          ).annotate({
                            description:
                              'Timing advance (Optional). Round-Trip distance presented in the units of 4*c/7.68e6 ~156 meters. That is, the scaling factor is 4 times the chip length at chip rate of 7.68 Mchips/s. Note that at chip rates 1.28 Mchips/s and 3.84 Mchips/s you need to scale according to chip length of 7.68 Mchips/s, that is, multiply by 6 or 2 if needed.',
                          }),
                        ),
                        timestamp: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description: 'Time of the cell measurement (UTC) (Optional)',
                          }),
                        ),
                        uarfcn: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(16383),
                          ).annotate({
                            description:
                              'Carrier frequency of a UTRA-TDD Serving Cell (Optional, you must specify a value for this item when you specify a value for cellparams).',
                          }),
                        ),
                      }).annotate({ description: 'TD-SCDMA measurement' }),
                    )
                      .check(Schema.isMaxLength(16))
                      .annotate({ description: 'TD-SCDMA cell (UTRA-TDD, 3G UMTS TDD)' }),
                  ),
                  wcdma: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        cid: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(268435455),
                        ).annotate({
                          description:
                            'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the WCDMA cell, lac is optional.',
                        }),
                        lac: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1),
                            Schema.isLessThanOrEqualTo(65535),
                          ).annotate({ description: 'Location Area Code (Optional)' }),
                        ),
                        mcc: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(200),
                          Schema.isLessThanOrEqualTo(999),
                        ).annotate({ description: 'Mobile Country Code' }),
                        mnc: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(999),
                        ).annotate({ description: 'Mobile Network Code' }),
                        nmr: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              cid: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(268435455),
                                ).annotate({
                                  description: 'UTRAN Cell Identifier (uc-id) (Optional)',
                                }),
                              ),
                              pathloss: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(46),
                                  Schema.isLessThanOrEqualTo(158),
                                ).annotate({ description: 'UTRAN path loss (dB) (Optional).' }),
                              ),
                              psc: Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(511),
                              ).annotate({
                                description:
                                  'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel)',
                              }),
                              rscp: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(-120),
                                  Schema.isLessThanOrEqualTo(-25),
                                ).annotate({
                                  description:
                                    'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                                }),
                              ),
                              uarfcndl: Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(16383),
                              ).annotate({
                                description: 'Downlink frequency of a UTRA-FDD Serving Cell',
                              }),
                            }).annotate({ description: 'WCDMA Network measurement' }),
                          )
                            .check(Schema.isMaxLength(256))
                            .annotate({
                              description:
                                'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
                            }),
                        ),
                        pathloss: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(46),
                            Schema.isLessThanOrEqualTo(158),
                          ).annotate({ description: 'UTRAN path loss (dB) (Optional).' }),
                        ),
                        psc: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(511),
                          ).annotate({
                            description:
                              'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel) (Optional, you must specify a value for this item when you specify a value for uarfcndl).',
                          }),
                        ),
                        rscp: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(-120),
                            Schema.isLessThanOrEqualTo(-25),
                          ).annotate({
                            description:
                              'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                          }),
                        ),
                        timestamp: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description: 'Time of the cell measurement (UTC) (Optional)',
                          }),
                        ),
                        uarfcndl: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(16383),
                          ).annotate({
                            description:
                              'Downlink frequency of a UTRA-FDD Serving Cell (Optional, you must specify a value for this item when you specify a value for psc).',
                          }),
                        ),
                      }).annotate({ description: 'WCDMA measurement' }),
                    )
                      .check(Schema.isMaxLength(16))
                      .annotate({ description: 'WCDMA cells (UTRA-FDD, 3G UMTS)' }),
                  ),
                  wlan: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        band: Schema.optionalKey(
                          Schema.Literals([2.4, 3.65, 5]).annotate({
                            description:
                              'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                          }),
                        ),
                        mac: Schema.String.check(
                          Schema.isPattern(
                            /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                          ),
                        ).annotate({
                          description:
                            "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                        }),
                        powrx: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(-128),
                            Schema.isLessThanOrEqualTo(0),
                          ).annotate({
                            description: 'Received signal level (dBm) at the terminal (Optional)',
                          }),
                        ),
                        timestamp: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description: 'Time of the wlan measurement (UTC) (Optional)',
                          }),
                        ),
                      }).annotate({ description: 'WLAN measurement' }),
                    )
                      .check(Schema.isMaxLength(128))
                      .annotate({ description: 'WLAN access points' }),
                  ),
                }).annotate({
                  description:
                    'Radio measurements used for positioning or radio map contribution.\n',
                }),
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
              timestamp: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(2),
                Schema.isLessThanOrEqualTo(4102448400000),
              ).annotate({
                description:
                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nSpecifies the time the device telemetry measurements were taken.\n',
              }),
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Tracking ID or application specific external ID, needed only if ingesting on behalf of another device.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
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
                    Object.keys(input).every((key) => ['samplingFrequency', 'type'].includes(key)),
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3Batch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The user's project appId. Used together with an external ID to identify the virtual devices.",
            }),
          ),
          data: Schema.Array(
            Schema.Struct({
              ...Schema.Struct({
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
                scan: Schema.optionalKey(
                  Schema.Struct({
                    bt: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          eddystoneId: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => [...input].length === 24, {
                                expected: 'a string of 24 characters',
                              }),
                            ).annotate({
                              description:
                                'Full Identifier as Base64 string. A combination of 10-byte Namespace component and a 6-byte Instance component',
                            }),
                          ),
                          iBeaconId: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => [...input].length === 28, {
                                expected: 'a string of 28 characters',
                              }),
                            ).annotate({
                              description:
                                'Full Identifier as Base64 string. A combination of 16-byte UUID + 2-byte major + 2-byte minor',
                            }),
                          ),
                          mac: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                              ),
                            ).annotate({
                              description:
                                'The MAC address of the Bluetooth access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. For privacy reasons positioning based on a single Bluetooth AP is not possible. There must be at least one other matching WLAN or Bluetooth access point. Either MAC, EddystoneId, or iBeaconId is required.',
                            }),
                          ),
                          rss: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(-128),
                            Schema.isLessThanOrEqualTo(0),
                          ).annotate({
                            description: 'Received signal strength (dBm) at the terminal',
                          }),
                          timestamp: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({ description: 'Time of the measurement (UTC)' }),
                          ),
                        }).annotate({
                          description:
                            'Bluetooth measurement. In addition to rss, one of mac, eddystoneId, or iBeaconId is required.',
                        }),
                      )
                        .check(Schema.isMaxLength(128))
                        .annotate({ description: 'Bluetooth access points' }),
                    ),
                    cdma: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          baselat: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(-90),
                              Schema.isLessThanOrEqualTo(90),
                            ).annotate({ description: 'Base station latitude (Optional)' }),
                          ),
                          baselng: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(-180),
                              Schema.isLessThanOrEqualTo(180),
                            ).annotate({ description: 'Base station longitude (Optional)' }),
                          ),
                          bsid: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(65535),
                          ).annotate({ description: 'Base Station ID, BID' }),
                          channel: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(2047),
                            ).annotate({
                              description:
                                'CDMA channel frequency (Optional, you must specify a value for this item when you specify a value for pnoffset)',
                            }),
                          ),
                          nid: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(65535),
                          ).annotate({ description: 'Network Id, NID' }),
                          nmr: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                bsid: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(0),
                                    Schema.isLessThanOrEqualTo(65535),
                                  ).annotate({ description: 'Base Station ID (Optional)' }),
                                ),
                                channel: Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(2047),
                                ).annotate({ description: 'CDMA channel frequency' }),
                                frequency: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(0),
                                    Schema.isLessThanOrEqualTo(2047),
                                  ).annotate({ description: "Deprecated. Use 'channel' instead." }),
                                ),
                                pilotpower: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(-142),
                                    Schema.isLessThanOrEqualTo(-49),
                                  ).annotate({
                                    description:
                                      'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                                  }),
                                ),
                                pnoffset: Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(511),
                                ).annotate({ description: 'Pseudonoise offset' }),
                              }).annotate({ description: 'CDMA Network measurement' }),
                            )
                              .check(Schema.isMaxLength(32))
                              .annotate({ description: 'CDMA Network measurements (Optional)' }),
                          ),
                          pilotpower: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(-142),
                              Schema.isLessThanOrEqualTo(-49),
                            ).annotate({
                              description:
                                'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                            }),
                          ),
                          pnoffset: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(511),
                            ).annotate({
                              description:
                                'Pseudonoise offset (Optional, you must specify a value for this item when you specify a value for channel)',
                            }),
                          ),
                          rz: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(4095),
                            ).annotate({ description: 'Registration zone (Optional)' }),
                          ),
                          sid: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1),
                            Schema.isLessThanOrEqualTo(32767),
                          ).annotate({ description: 'System Id, SID' }),
                          timestamp: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'Time of the cell measurement (UTC) (Optional)',
                            }),
                          ),
                        }).annotate({ description: 'CDMA measurement' }),
                      )
                        .check(Schema.isMaxLength(16))
                        .annotate({ description: 'CDMA cells' }),
                    ),
                    country: Schema.optionalKey(
                      Schema.Struct({
                        mcc: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(200),
                          Schema.isLessThanOrEqualTo(999),
                        ).annotate({ description: 'Mobile Country Code' }),
                      }).annotate({
                        description:
                          'Indicates in which country the WLAN APs are located (in case cell data is not present in radio_observations)',
                      }),
                    ),
                    gps: Schema.optionalKey(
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
                          ).annotate({
                            description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                          }),
                        ),
                      }).annotate({
                        description:
                          "Optionally supply this to improve HERE Tracking's positioning service by\ncontributing the scan data along with a GPS position.\n",
                      }),
                    ),
                    gsm: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          bcch: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1023),
                            ).annotate({
                              description:
                                'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel) (Optional, you must specify a value for this item when you specify a value for bsic).',
                            }),
                          ),
                          bsic: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(63),
                            ).annotate({
                              description:
                                'Base Station Identity Code (for instance, color code) (Optional, you must specify a value for this item when you specify a value for bcch).',
                            }),
                          ),
                          cid: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(65535),
                          ).annotate({
                            description:
                              'Cell Identifier, 16 bits. Mcc+mnc+lac+cid uniquely identifies the GSM cell.',
                          }),
                          lac: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1),
                            Schema.isLessThanOrEqualTo(65535),
                          ).annotate({ description: 'Location Area Code' }),
                          mcc: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(200),
                            Schema.isLessThanOrEqualTo(999),
                          ).annotate({ description: 'Mobile Country Code' }),
                          mnc: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(999),
                          ).annotate({ description: 'Mobile Network Code' }),
                          nmr: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                bcch: Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1023),
                                ).annotate({
                                  description:
                                    'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel)',
                                }),
                                bsic: Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(63),
                                ).annotate({
                                  description:
                                    'Base Station Identity Code (for instance, color code)',
                                }),
                                cid: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(0),
                                    Schema.isLessThanOrEqualTo(65535),
                                  ).annotate({ description: 'Cell Identifier (Optional)' }),
                                ),
                                lac: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(1),
                                    Schema.isLessThanOrEqualTo(65535),
                                  ).annotate({ description: 'Location Area Code (Optional)' }),
                                ),
                                rxlevel: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(-110),
                                    Schema.isLessThanOrEqualTo(-25),
                                  ).annotate({
                                    description:
                                      'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                                  }),
                                ),
                              }).annotate({ description: 'GSM Network measurement' }),
                            )
                              .check(Schema.isMaxLength(16))
                              .annotate({ description: 'Network measurements (Optional)' }),
                          ),
                          rxlevel: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(-110),
                              Schema.isLessThanOrEqualTo(-25),
                            ).annotate({
                              description:
                                'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                            }),
                          ),
                          ta: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(63),
                            ).annotate({
                              description:
                                'Timing advance (Optional). Expressed in the units of GSM bits equaling to 48/13 μs ~ 1107 meters.',
                            }),
                          ),
                          timestamp: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'Time of the cell measurement (UTC) (Optional)',
                            }),
                          ),
                        }).annotate({ description: 'GSM measurement' }),
                      )
                        .check(Schema.isMaxLength(16))
                        .annotate({ description: 'GSM cells (GERAN)' }),
                    ),
                    lte: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          cid: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(268435455),
                          ).annotate({
                            description:
                              'E-UTRA Cell Identifier, 28 bits (20 bits eNodeB and 8 bits Cell id). Mcc+mnc+cid uniquely identifies the LTE cell, tac is optional.',
                          }),
                          earfcn: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(65535),
                            ).annotate({
                              description:
                                'Evolved Absolute Radio Frequency Channel (Optional, you must specify a value for this item when you specify a value for pci)',
                            }),
                          ),
                          mcc: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(200),
                            Schema.isLessThanOrEqualTo(999),
                          ).annotate({ description: 'Mobile Country Code' }),
                          mnc: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(999),
                          ).annotate({ description: 'Mobile Network Code' }),
                          nmr: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                cid: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(0),
                                    Schema.isLessThanOrEqualTo(268435455),
                                  ).annotate({ description: 'E-UTRA Cell Identifier (Optional)' }),
                                ),
                                earfcn: Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(65535),
                                ).annotate({
                                  description: 'Evolved Absolute Radio Frequency Channel',
                                }),
                                pci: Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(503),
                                ).annotate({ description: 'Physical Cell Identity' }),
                                rsrp: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(-140),
                                    Schema.isLessThanOrEqualTo(-44),
                                  ).annotate({
                                    description:
                                      'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                                  }),
                                ),
                                rsrq: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(-19.5),
                                    Schema.isLessThanOrEqualTo(-3),
                                  ).annotate({
                                    description:
                                      'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                                  }),
                                ),
                              }).annotate({ description: 'LTE Network measurement' }),
                            )
                              .check(Schema.isMaxLength(16))
                              .annotate({ description: 'Network measurements (Optional)' }),
                          ),
                          pci: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(503),
                            ).annotate({
                              description:
                                'Physical Cell Identity (Optional, you must specify a value for this item when you specify a value for earfcn)',
                            }),
                          ),
                          rsrp: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(-140),
                              Schema.isLessThanOrEqualTo(-44),
                            ).annotate({
                              description:
                                'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                            }),
                          ),
                          rsrq: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(-19.5),
                              Schema.isLessThanOrEqualTo(-3),
                            ).annotate({
                              description:
                                'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                            }),
                          ),
                          ta: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1282),
                            ).annotate({
                              description:
                                'Timing Advance (Optional). Expressed in the units of 16*Ts (16 Basic time units) = 16/(15000*2048) seconds ~ 156meters. For reference see TS 36.213 and 36.211.',
                            }),
                          ),
                          tac: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(65535),
                            ).annotate({ description: 'Tracking Area Code (Optional)' }),
                          ),
                          timestamp: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'Time of the cell measurement (UTC) (Optional)',
                            }),
                          ),
                        }).annotate({ description: 'LTE measurement' }),
                      )
                        .check(Schema.isMaxLength(16))
                        .annotate({ description: 'LTE cells (E-UTRA, 4G)' }),
                    ),
                    tdscdma: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          cellparams: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(127),
                            ).annotate({
                              description:
                                'Cell Parameters ID (CDMA Spreading Code ID) (Optional, you must specify a value for this item when you specify a value for uarfcn).',
                            }),
                          ),
                          cid: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(268435455),
                          ).annotate({
                            description:
                              'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the TDSCDMA cell, lac is optional.',
                          }),
                          lac: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(1),
                              Schema.isLessThanOrEqualTo(65535),
                            ).annotate({ description: 'Location Area Code (Optional)' }),
                          ),
                          mcc: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(200),
                            Schema.isLessThanOrEqualTo(999),
                          ).annotate({ description: 'Mobile Country Code' }),
                          mnc: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(999),
                          ).annotate({ description: 'Mobile Network Code' }),
                          nmr: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                cellparams: Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(127),
                                ).annotate({
                                  description: 'Cell Parameters ID (CDMA Spreading Code ID)',
                                }),
                                cid: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(0),
                                    Schema.isLessThanOrEqualTo(268435455),
                                  ).annotate({ description: 'Cell Identifier (uc-id) (Optional)' }),
                                ),
                                pathloss: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(46),
                                    Schema.isLessThanOrEqualTo(158),
                                  ).annotate({
                                    description:
                                      'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                                  }),
                                ),
                                rscp: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(-120),
                                    Schema.isLessThanOrEqualTo(-25),
                                  ).annotate({
                                    description:
                                      'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                                  }),
                                ),
                                uarfcn: Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(16383),
                                ).annotate({
                                  description: 'Carrier frequency of a UTRA-TDD Serving Cell',
                                }),
                              }).annotate({ description: 'TD-SCDMA Network measurement' }),
                            )
                              .check(Schema.isMaxLength(256))
                              .annotate({
                                description:
                                  'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
                              }),
                          ),
                          pathloss: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(46),
                              Schema.isLessThanOrEqualTo(158),
                            ).annotate({
                              description:
                                'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                            }),
                          ),
                          rscp: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(-120),
                              Schema.isLessThanOrEqualTo(-25),
                            ).annotate({
                              description:
                                'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                            }),
                          ),
                          ta: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1530),
                            ).annotate({
                              description:
                                'Timing advance (Optional). Round-Trip distance presented in the units of 4*c/7.68e6 ~156 meters. That is, the scaling factor is 4 times the chip length at chip rate of 7.68 Mchips/s. Note that at chip rates 1.28 Mchips/s and 3.84 Mchips/s you need to scale according to chip length of 7.68 Mchips/s, that is, multiply by 6 or 2 if needed.',
                            }),
                          ),
                          timestamp: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'Time of the cell measurement (UTC) (Optional)',
                            }),
                          ),
                          uarfcn: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(16383),
                            ).annotate({
                              description:
                                'Carrier frequency of a UTRA-TDD Serving Cell (Optional, you must specify a value for this item when you specify a value for cellparams).',
                            }),
                          ),
                        }).annotate({ description: 'TD-SCDMA measurement' }),
                      )
                        .check(Schema.isMaxLength(16))
                        .annotate({ description: 'TD-SCDMA cell (UTRA-TDD, 3G UMTS TDD)' }),
                    ),
                    wcdma: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          cid: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(268435455),
                          ).annotate({
                            description:
                              'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the WCDMA cell, lac is optional.',
                          }),
                          lac: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(1),
                              Schema.isLessThanOrEqualTo(65535),
                            ).annotate({ description: 'Location Area Code (Optional)' }),
                          ),
                          mcc: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(200),
                            Schema.isLessThanOrEqualTo(999),
                          ).annotate({ description: 'Mobile Country Code' }),
                          mnc: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(999),
                          ).annotate({ description: 'Mobile Network Code' }),
                          nmr: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                cid: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(0),
                                    Schema.isLessThanOrEqualTo(268435455),
                                  ).annotate({
                                    description: 'UTRAN Cell Identifier (uc-id) (Optional)',
                                  }),
                                ),
                                pathloss: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(46),
                                    Schema.isLessThanOrEqualTo(158),
                                  ).annotate({ description: 'UTRAN path loss (dB) (Optional).' }),
                                ),
                                psc: Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(511),
                                ).annotate({
                                  description:
                                    'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel)',
                                }),
                                rscp: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(-120),
                                    Schema.isLessThanOrEqualTo(-25),
                                  ).annotate({
                                    description:
                                      'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                                  }),
                                ),
                                uarfcndl: Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(16383),
                                ).annotate({
                                  description: 'Downlink frequency of a UTRA-FDD Serving Cell',
                                }),
                              }).annotate({ description: 'WCDMA Network measurement' }),
                            )
                              .check(Schema.isMaxLength(256))
                              .annotate({
                                description:
                                  'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
                              }),
                          ),
                          pathloss: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(46),
                              Schema.isLessThanOrEqualTo(158),
                            ).annotate({ description: 'UTRAN path loss (dB) (Optional).' }),
                          ),
                          psc: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(511),
                            ).annotate({
                              description:
                                'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel) (Optional, you must specify a value for this item when you specify a value for uarfcndl).',
                            }),
                          ),
                          rscp: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(-120),
                              Schema.isLessThanOrEqualTo(-25),
                            ).annotate({
                              description:
                                'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                            }),
                          ),
                          timestamp: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'Time of the cell measurement (UTC) (Optional)',
                            }),
                          ),
                          uarfcndl: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(16383),
                            ).annotate({
                              description:
                                'Downlink frequency of a UTRA-FDD Serving Cell (Optional, you must specify a value for this item when you specify a value for psc).',
                            }),
                          ),
                        }).annotate({ description: 'WCDMA measurement' }),
                      )
                        .check(Schema.isMaxLength(16))
                        .annotate({ description: 'WCDMA cells (UTRA-FDD, 3G UMTS)' }),
                    ),
                    wlan: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          band: Schema.optionalKey(
                            Schema.Literals([2.4, 3.65, 5]).annotate({
                              description:
                                'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                            }),
                          ),
                          mac: Schema.String.check(
                            Schema.isPattern(
                              /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                            ),
                          ).annotate({
                            description:
                              "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                          }),
                          powrx: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(-128),
                              Schema.isLessThanOrEqualTo(0),
                            ).annotate({
                              description: 'Received signal level (dBm) at the terminal (Optional)',
                            }),
                          ),
                          timestamp: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'Time of the wlan measurement (UTC) (Optional)',
                            }),
                          ),
                        }).annotate({ description: 'WLAN measurement' }),
                      )
                        .check(Schema.isMaxLength(128))
                        .annotate({ description: 'WLAN access points' }),
                    ),
                  }).annotate({
                    description:
                      'Radio measurements used for positioning or radio map contribution.\n',
                  }),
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
                        description: 'The last known device sensor data reported by the device.\n',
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
                timestamp: Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(2),
                  Schema.isLessThanOrEqualTo(4102448400000),
                ).annotate({
                  description:
                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nSpecifies the time the device telemetry measurements were taken.\n',
                }),
              }).fields,
              ...Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({ description: 'Tracking ID or application specific external ID.' }),
                ),
              }).fields,
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              appId: 'MyAppId123',
              data: [
                {
                  id: 'MyDevice1',
                  scan: {
                    gsm: [
                      {
                        cid: 16504,
                        lac: 5126,
                        mcc: 262,
                        mnc: 1,
                        nmr: [
                          { bcch: '82', bsic: '6' },
                          { bcch: '85', bsic: '7' },
                          { bcch: '93', bsic: '12' },
                          { bcch: '88', bsic: '13' },
                          { bcch: '88', bsic: '19' },
                        ],
                      },
                    ],
                  },
                  timestamp: 1515169948976,
                },
                {
                  id: 'MyDevice2',
                  payload: { sensor: 'data' },
                  scan: {
                    wlan: [
                      { mac: '1c:1d:86:07:01:0f', powrx: -45 },
                      { mac: 'e4:f4:c6:d9:85:59', powrx: -39 },
                      { mac: '1c:1d:86:07:01:0d', powrx: -43 },
                      { mac: '1c:1d:86:07:01:0b', powrx: -44 },
                      { mac: '1c:1d:86:07:01:04', powrx: -58 },
                      { mac: '1c:1d:86:07:01:03', powrx: -59 },
                    ],
                  },
                  timestamp: 1515169948976,
                },
              ],
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Health: t.procedure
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
  getV3Version: t.procedure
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
})
