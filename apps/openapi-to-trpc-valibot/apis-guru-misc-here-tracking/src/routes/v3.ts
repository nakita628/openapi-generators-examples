import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const v3Router = t.router({
  postV3: t.procedure
    .input(
      v.object({
        async: v.optional(v.boolean(), false),
        appId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The user's project appId. Used together with an external ID to identify the virtual device.",
            ),
          ),
        ),
        data: v.array(
          v.object({
            payload: v.optional(
              v.pipe(
                v.object({}),
                v.description('A free format JSON object.\nThe maximum size is 1000B.\n'),
              ),
            ),
            position: v.optional(
              v.pipe(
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
            ),
            scan: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    bt: v.pipe(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              eddystoneId: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.codePoints(24)),
                                  v.description(
                                    'Full Identifier as Base64 string. A combination of 10-byte Namespace component and a 6-byte Instance component',
                                  ),
                                ),
                              ),
                              iBeaconId: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.codePoints(28)),
                                  v.description(
                                    'Full Identifier as Base64 string. A combination of 16-byte UUID + 2-byte major + 2-byte minor',
                                  ),
                                ),
                              ),
                              mac: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                                    ),
                                  ),
                                  v.description(
                                    'The MAC address of the Bluetooth access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. For privacy reasons positioning based on a single Bluetooth AP is not possible. There must be at least one other matching WLAN or Bluetooth access point. Either MAC, EddystoneId, or iBeaconId is required.',
                                  ),
                                ),
                              ),
                              rss: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(-128), v.maxValue(0)),
                                v.description('Received signal strength (dBm) at the terminal'),
                              ),
                              timestamp: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ),
                                  v.description('Time of the measurement (UTC)'),
                                ),
                              ),
                            }),
                            v.description(
                              'Bluetooth measurement. In addition to rss, one of mac, eddystoneId, or iBeaconId is required.',
                            ),
                          ),
                        ),
                        v.maxLength(128),
                      ),
                      v.description('Bluetooth access points'),
                    ),
                    cdma: v.pipe(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              baselat: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                                  v.description('Base station latitude (Optional)'),
                                ),
                              ),
                              baselng: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                                  v.description('Base station longitude (Optional)'),
                                ),
                              ),
                              bsid: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
                                v.description('Base Station ID, BID'),
                              ),
                              channel: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2047)),
                                  v.description(
                                    'CDMA channel frequency (Optional, you must specify a value for this item when you specify a value for pnoffset)',
                                  ),
                                ),
                              ),
                              nid: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
                                v.description('Network Id, NID'),
                              ),
                              nmr: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.array(
                                      v.pipe(
                                        v.object({
                                          bsid: v.optional(
                                            v.pipe(
                                              v.pipe(
                                                v.number(),
                                                v.integer(),
                                                v.minValue(0),
                                                v.maxValue(65535),
                                              ),
                                              v.description('Base Station ID (Optional)'),
                                            ),
                                          ),
                                          channel: v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(0),
                                              v.maxValue(2047),
                                            ),
                                            v.description('CDMA channel frequency'),
                                          ),
                                          frequency: v.optional(
                                            v.pipe(
                                              v.pipe(
                                                v.number(),
                                                v.integer(),
                                                v.minValue(0),
                                                v.maxValue(2047),
                                              ),
                                              v.description("Deprecated. Use 'channel' instead."),
                                            ),
                                          ),
                                          pilotpower: v.optional(
                                            v.pipe(
                                              v.pipe(
                                                v.number(),
                                                v.integer(),
                                                v.minValue(-142),
                                                v.maxValue(-49),
                                              ),
                                              v.description(
                                                'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                                              ),
                                            ),
                                          ),
                                          pnoffset: v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(0),
                                              v.maxValue(511),
                                            ),
                                            v.description('Pseudonoise offset'),
                                          ),
                                        }),
                                        v.description('CDMA Network measurement'),
                                      ),
                                    ),
                                    v.maxLength(32),
                                  ),
                                  v.description('CDMA Network measurements (Optional)'),
                                ),
                              ),
                              pilotpower: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(-142),
                                    v.maxValue(-49),
                                  ),
                                  v.description(
                                    'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                                  ),
                                ),
                              ),
                              pnoffset: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(511)),
                                  v.description(
                                    'Pseudonoise offset (Optional, you must specify a value for this item when you specify a value for channel)',
                                  ),
                                ),
                              ),
                              rz: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4095)),
                                  v.description('Registration zone (Optional)'),
                                ),
                              ),
                              sid: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767)),
                                v.description('System Id, SID'),
                              ),
                              timestamp: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ),
                                  v.description('Time of the cell measurement (UTC) (Optional)'),
                                ),
                              ),
                            }),
                            v.description('CDMA measurement'),
                          ),
                        ),
                        v.maxLength(16),
                      ),
                      v.description('CDMA cells'),
                    ),
                    country: v.pipe(
                      v.object({
                        mcc: v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(999)),
                          v.description('Mobile Country Code'),
                        ),
                      }),
                      v.description(
                        'Indicates in which country the WLAN APs are located (in case cell data is not present in radio_observations)',
                      ),
                    ),
                    gps: v.pipe(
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
                            v.description(
                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                            ),
                          ),
                        ),
                      }),
                      v.description(
                        "Optionally supply this to improve HERE Tracking's positioning service by\ncontributing the scan data along with a GPS position.\n",
                      ),
                    ),
                    gsm: v.pipe(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              bcch: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1023)),
                                  v.description(
                                    'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel) (Optional, you must specify a value for this item when you specify a value for bsic).',
                                  ),
                                ),
                              ),
                              bsic: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(63)),
                                  v.description(
                                    'Base Station Identity Code (for instance, color code) (Optional, you must specify a value for this item when you specify a value for bcch).',
                                  ),
                                ),
                              ),
                              cid: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
                                v.description(
                                  'Cell Identifier, 16 bits. Mcc+mnc+lac+cid uniquely identifies the GSM cell.',
                                ),
                              ),
                              lac: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
                                v.description('Location Area Code'),
                              ),
                              mcc: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(999)),
                                v.description('Mobile Country Code'),
                              ),
                              mnc: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)),
                                v.description('Mobile Network Code'),
                              ),
                              nmr: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.array(
                                      v.pipe(
                                        v.object({
                                          bcch: v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(0),
                                              v.maxValue(1023),
                                            ),
                                            v.description(
                                              'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel)',
                                            ),
                                          ),
                                          bsic: v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(0),
                                              v.maxValue(63),
                                            ),
                                            v.description(
                                              'Base Station Identity Code (for instance, color code)',
                                            ),
                                          ),
                                          cid: v.optional(
                                            v.pipe(
                                              v.pipe(
                                                v.number(),
                                                v.integer(),
                                                v.minValue(0),
                                                v.maxValue(65535),
                                              ),
                                              v.description('Cell Identifier (Optional)'),
                                            ),
                                          ),
                                          lac: v.optional(
                                            v.pipe(
                                              v.pipe(
                                                v.number(),
                                                v.integer(),
                                                v.minValue(1),
                                                v.maxValue(65535),
                                              ),
                                              v.description('Location Area Code (Optional)'),
                                            ),
                                          ),
                                          rxlevel: v.optional(
                                            v.pipe(
                                              v.pipe(
                                                v.number(),
                                                v.integer(),
                                                v.minValue(-110),
                                                v.maxValue(-25),
                                              ),
                                              v.description(
                                                'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                                              ),
                                            ),
                                          ),
                                        }),
                                        v.description('GSM Network measurement'),
                                      ),
                                    ),
                                    v.maxLength(16),
                                  ),
                                  v.description('Network measurements (Optional)'),
                                ),
                              ),
                              rxlevel: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(-110),
                                    v.maxValue(-25),
                                  ),
                                  v.description(
                                    'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                                  ),
                                ),
                              ),
                              ta: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(63)),
                                  v.description(
                                    'Timing advance (Optional). Expressed in the units of GSM bits equaling to 48/13 μs ~ 1107 meters.',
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
                                  v.description('Time of the cell measurement (UTC) (Optional)'),
                                ),
                              ),
                            }),
                            v.description('GSM measurement'),
                          ),
                        ),
                        v.maxLength(16),
                      ),
                      v.description('GSM cells (GERAN)'),
                    ),
                    lte: v.pipe(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              cid: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(0),
                                  v.maxValue(268435455),
                                ),
                                v.description(
                                  'E-UTRA Cell Identifier, 28 bits (20 bits eNodeB and 8 bits Cell id). Mcc+mnc+cid uniquely identifies the LTE cell, tac is optional.',
                                ),
                              ),
                              earfcn: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
                                  v.description(
                                    'Evolved Absolute Radio Frequency Channel (Optional, you must specify a value for this item when you specify a value for pci)',
                                  ),
                                ),
                              ),
                              mcc: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(999)),
                                v.description('Mobile Country Code'),
                              ),
                              mnc: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)),
                                v.description('Mobile Network Code'),
                              ),
                              nmr: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.array(
                                      v.pipe(
                                        v.object({
                                          cid: v.optional(
                                            v.pipe(
                                              v.pipe(
                                                v.number(),
                                                v.integer(),
                                                v.minValue(0),
                                                v.maxValue(268435455),
                                              ),
                                              v.description('E-UTRA Cell Identifier (Optional)'),
                                            ),
                                          ),
                                          earfcn: v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(0),
                                              v.maxValue(65535),
                                            ),
                                            v.description(
                                              'Evolved Absolute Radio Frequency Channel',
                                            ),
                                          ),
                                          pci: v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(0),
                                              v.maxValue(503),
                                            ),
                                            v.description('Physical Cell Identity'),
                                          ),
                                          rsrp: v.optional(
                                            v.pipe(
                                              v.pipe(
                                                v.number(),
                                                v.integer(),
                                                v.minValue(-140),
                                                v.maxValue(-44),
                                              ),
                                              v.description(
                                                'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                                              ),
                                            ),
                                          ),
                                          rsrq: v.optional(
                                            v.pipe(
                                              v.pipe(v.number(), v.minValue(-19.5), v.maxValue(-3)),
                                              v.description(
                                                'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                                              ),
                                            ),
                                          ),
                                        }),
                                        v.description('LTE Network measurement'),
                                      ),
                                    ),
                                    v.maxLength(16),
                                  ),
                                  v.description('Network measurements (Optional)'),
                                ),
                              ),
                              pci: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(503)),
                                  v.description(
                                    'Physical Cell Identity (Optional, you must specify a value for this item when you specify a value for earfcn)',
                                  ),
                                ),
                              ),
                              rsrp: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(-140),
                                    v.maxValue(-44),
                                  ),
                                  v.description(
                                    'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                                  ),
                                ),
                              ),
                              rsrq: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.minValue(-19.5), v.maxValue(-3)),
                                  v.description(
                                    'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                                  ),
                                ),
                              ),
                              ta: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1282)),
                                  v.description(
                                    'Timing Advance (Optional). Expressed in the units of 16*Ts (16 Basic time units) = 16/(15000*2048) seconds ~ 156meters. For reference see TS 36.213 and 36.211.',
                                  ),
                                ),
                              ),
                              tac: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
                                  v.description('Tracking Area Code (Optional)'),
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
                                  v.description('Time of the cell measurement (UTC) (Optional)'),
                                ),
                              ),
                            }),
                            v.description('LTE measurement'),
                          ),
                        ),
                        v.maxLength(16),
                      ),
                      v.description('LTE cells (E-UTRA, 4G)'),
                    ),
                    tdscdma: v.pipe(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              cellparams: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(127)),
                                  v.description(
                                    'Cell Parameters ID (CDMA Spreading Code ID) (Optional, you must specify a value for this item when you specify a value for uarfcn).',
                                  ),
                                ),
                              ),
                              cid: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(0),
                                  v.maxValue(268435455),
                                ),
                                v.description(
                                  'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the TDSCDMA cell, lac is optional.',
                                ),
                              ),
                              lac: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
                                  v.description('Location Area Code (Optional)'),
                                ),
                              ),
                              mcc: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(999)),
                                v.description('Mobile Country Code'),
                              ),
                              mnc: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)),
                                v.description('Mobile Network Code'),
                              ),
                              nmr: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.array(
                                      v.pipe(
                                        v.object({
                                          cellparams: v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(0),
                                              v.maxValue(127),
                                            ),
                                            v.description(
                                              'Cell Parameters ID (CDMA Spreading Code ID)',
                                            ),
                                          ),
                                          cid: v.optional(
                                            v.pipe(
                                              v.pipe(
                                                v.number(),
                                                v.integer(),
                                                v.minValue(0),
                                                v.maxValue(268435455),
                                              ),
                                              v.description('Cell Identifier (uc-id) (Optional)'),
                                            ),
                                          ),
                                          pathloss: v.optional(
                                            v.pipe(
                                              v.pipe(
                                                v.number(),
                                                v.integer(),
                                                v.minValue(46),
                                                v.maxValue(158),
                                              ),
                                              v.description(
                                                'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                                              ),
                                            ),
                                          ),
                                          rscp: v.optional(
                                            v.pipe(
                                              v.pipe(
                                                v.number(),
                                                v.integer(),
                                                v.minValue(-120),
                                                v.maxValue(-25),
                                              ),
                                              v.description(
                                                'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                                              ),
                                            ),
                                          ),
                                          uarfcn: v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(0),
                                              v.maxValue(16383),
                                            ),
                                            v.description(
                                              'Carrier frequency of a UTRA-TDD Serving Cell',
                                            ),
                                          ),
                                        }),
                                        v.description('TD-SCDMA Network measurement'),
                                      ),
                                    ),
                                    v.maxLength(256),
                                  ),
                                  v.description(
                                    'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
                                  ),
                                ),
                              ),
                              pathloss: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(46), v.maxValue(158)),
                                  v.description(
                                    'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                                  ),
                                ),
                              ),
                              rscp: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(-120),
                                    v.maxValue(-25),
                                  ),
                                  v.description(
                                    'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                                  ),
                                ),
                              ),
                              ta: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1530)),
                                  v.description(
                                    'Timing advance (Optional). Round-Trip distance presented in the units of 4*c/7.68e6 ~156 meters. That is, the scaling factor is 4 times the chip length at chip rate of 7.68 Mchips/s. Note that at chip rates 1.28 Mchips/s and 3.84 Mchips/s you need to scale according to chip length of 7.68 Mchips/s, that is, multiply by 6 or 2 if needed.',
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
                                  v.description('Time of the cell measurement (UTC) (Optional)'),
                                ),
                              ),
                              uarfcn: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(16383)),
                                  v.description(
                                    'Carrier frequency of a UTRA-TDD Serving Cell (Optional, you must specify a value for this item when you specify a value for cellparams).',
                                  ),
                                ),
                              ),
                            }),
                            v.description('TD-SCDMA measurement'),
                          ),
                        ),
                        v.maxLength(16),
                      ),
                      v.description('TD-SCDMA cell (UTRA-TDD, 3G UMTS TDD)'),
                    ),
                    wcdma: v.pipe(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              cid: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(0),
                                  v.maxValue(268435455),
                                ),
                                v.description(
                                  'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the WCDMA cell, lac is optional.',
                                ),
                              ),
                              lac: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
                                  v.description('Location Area Code (Optional)'),
                                ),
                              ),
                              mcc: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(999)),
                                v.description('Mobile Country Code'),
                              ),
                              mnc: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)),
                                v.description('Mobile Network Code'),
                              ),
                              nmr: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.array(
                                      v.pipe(
                                        v.object({
                                          cid: v.optional(
                                            v.pipe(
                                              v.pipe(
                                                v.number(),
                                                v.integer(),
                                                v.minValue(0),
                                                v.maxValue(268435455),
                                              ),
                                              v.description(
                                                'UTRAN Cell Identifier (uc-id) (Optional)',
                                              ),
                                            ),
                                          ),
                                          pathloss: v.optional(
                                            v.pipe(
                                              v.pipe(
                                                v.number(),
                                                v.integer(),
                                                v.minValue(46),
                                                v.maxValue(158),
                                              ),
                                              v.description('UTRAN path loss (dB) (Optional).'),
                                            ),
                                          ),
                                          psc: v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(0),
                                              v.maxValue(511),
                                            ),
                                            v.description(
                                              'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel)',
                                            ),
                                          ),
                                          rscp: v.optional(
                                            v.pipe(
                                              v.pipe(
                                                v.number(),
                                                v.integer(),
                                                v.minValue(-120),
                                                v.maxValue(-25),
                                              ),
                                              v.description(
                                                'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                                              ),
                                            ),
                                          ),
                                          uarfcndl: v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(0),
                                              v.maxValue(16383),
                                            ),
                                            v.description(
                                              'Downlink frequency of a UTRA-FDD Serving Cell',
                                            ),
                                          ),
                                        }),
                                        v.description('WCDMA Network measurement'),
                                      ),
                                    ),
                                    v.maxLength(256),
                                  ),
                                  v.description(
                                    'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
                                  ),
                                ),
                              ),
                              pathloss: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(46), v.maxValue(158)),
                                  v.description('UTRAN path loss (dB) (Optional).'),
                                ),
                              ),
                              psc: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(511)),
                                  v.description(
                                    'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel) (Optional, you must specify a value for this item when you specify a value for uarfcndl).',
                                  ),
                                ),
                              ),
                              rscp: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(-120),
                                    v.maxValue(-25),
                                  ),
                                  v.description(
                                    'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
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
                                  v.description('Time of the cell measurement (UTC) (Optional)'),
                                ),
                              ),
                              uarfcndl: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(16383)),
                                  v.description(
                                    'Downlink frequency of a UTRA-FDD Serving Cell (Optional, you must specify a value for this item when you specify a value for psc).',
                                  ),
                                ),
                              ),
                            }),
                            v.description('WCDMA measurement'),
                          ),
                        ),
                        v.maxLength(16),
                      ),
                      v.description('WCDMA cells (UTRA-FDD, 3G UMTS)'),
                    ),
                    wlan: v.pipe(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              band: v.optional(
                                v.pipe(
                                  v.union([v.literal(2.4), v.literal(3.65), v.literal(5)]),
                                  v.description(
                                    'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                                  ),
                                ),
                              ),
                              mac: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                                  ),
                                ),
                                v.description(
                                  "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                                ),
                              ),
                              powrx: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(-128), v.maxValue(0)),
                                  v.description(
                                    'Received signal level (dBm) at the terminal (Optional)',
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
                                  v.description('Time of the wlan measurement (UTC) (Optional)'),
                                ),
                              ),
                            }),
                            v.description('WLAN measurement'),
                          ),
                        ),
                        v.maxLength(128),
                      ),
                      v.description('WLAN access points'),
                    ),
                  }),
                ),
                v.description(
                  'Radio measurements used for positioning or radio map contribution.\n',
                ),
              ),
            ),
            system: v.optional(
              v.pipe(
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
            ),
            timestamp: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
              v.description(
                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nSpecifies the time the device telemetry measurements were taken.\n',
              ),
            ),
          }),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Tracking ID or application specific external ID, needed only if ingesting on behalf of another device.',
            ),
          ),
        ),
      }),
    )
    .output(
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
                          v.description('The rate at which to send sample results in milliseconds'),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3Batch: t.procedure
    .input(
      v.pipe(
        v.object({
          appId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "The user's project appId. Used together with an external ID to identify the virtual devices.",
              ),
            ),
          ),
          data: v.array(
            v.intersect([
              v.object({
                payload: v.optional(
                  v.pipe(
                    v.object({}),
                    v.description('A free format JSON object.\nThe maximum size is 1000B.\n'),
                  ),
                ),
                position: v.optional(
                  v.pipe(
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
                ),
                scan: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        bt: v.pipe(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.object({
                                  eddystoneId: v.optional(
                                    v.pipe(
                                      v.pipe(v.string(), v.codePoints(24)),
                                      v.description(
                                        'Full Identifier as Base64 string. A combination of 10-byte Namespace component and a 6-byte Instance component',
                                      ),
                                    ),
                                  ),
                                  iBeaconId: v.optional(
                                    v.pipe(
                                      v.pipe(v.string(), v.codePoints(28)),
                                      v.description(
                                        'Full Identifier as Base64 string. A combination of 16-byte UUID + 2-byte major + 2-byte minor',
                                      ),
                                    ),
                                  ),
                                  mac: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                                        ),
                                      ),
                                      v.description(
                                        'The MAC address of the Bluetooth access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. For privacy reasons positioning based on a single Bluetooth AP is not possible. There must be at least one other matching WLAN or Bluetooth access point. Either MAC, EddystoneId, or iBeaconId is required.',
                                      ),
                                    ),
                                  ),
                                  rss: v.pipe(
                                    v.pipe(
                                      v.number(),
                                      v.integer(),
                                      v.minValue(-128),
                                      v.maxValue(0),
                                    ),
                                    v.description('Received signal strength (dBm) at the terminal'),
                                  ),
                                  timestamp: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                        ),
                                      ),
                                      v.description('Time of the measurement (UTC)'),
                                    ),
                                  ),
                                }),
                                v.description(
                                  'Bluetooth measurement. In addition to rss, one of mac, eddystoneId, or iBeaconId is required.',
                                ),
                              ),
                            ),
                            v.maxLength(128),
                          ),
                          v.description('Bluetooth access points'),
                        ),
                        cdma: v.pipe(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.object({
                                  baselat: v.optional(
                                    v.pipe(
                                      v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                                      v.description('Base station latitude (Optional)'),
                                    ),
                                  ),
                                  baselng: v.optional(
                                    v.pipe(
                                      v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                                      v.description('Base station longitude (Optional)'),
                                    ),
                                  ),
                                  bsid: v.pipe(
                                    v.pipe(
                                      v.number(),
                                      v.integer(),
                                      v.minValue(0),
                                      v.maxValue(65535),
                                    ),
                                    v.description('Base Station ID, BID'),
                                  ),
                                  channel: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(0),
                                        v.maxValue(2047),
                                      ),
                                      v.description(
                                        'CDMA channel frequency (Optional, you must specify a value for this item when you specify a value for pnoffset)',
                                      ),
                                    ),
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
                                  nmr: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.array(
                                          v.pipe(
                                            v.object({
                                              bsid: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.integer(),
                                                    v.minValue(0),
                                                    v.maxValue(65535),
                                                  ),
                                                  v.description('Base Station ID (Optional)'),
                                                ),
                                              ),
                                              channel: v.pipe(
                                                v.pipe(
                                                  v.number(),
                                                  v.integer(),
                                                  v.minValue(0),
                                                  v.maxValue(2047),
                                                ),
                                                v.description('CDMA channel frequency'),
                                              ),
                                              frequency: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.integer(),
                                                    v.minValue(0),
                                                    v.maxValue(2047),
                                                  ),
                                                  v.description(
                                                    "Deprecated. Use 'channel' instead.",
                                                  ),
                                                ),
                                              ),
                                              pilotpower: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.integer(),
                                                    v.minValue(-142),
                                                    v.maxValue(-49),
                                                  ),
                                                  v.description(
                                                    'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                                                  ),
                                                ),
                                              ),
                                              pnoffset: v.pipe(
                                                v.pipe(
                                                  v.number(),
                                                  v.integer(),
                                                  v.minValue(0),
                                                  v.maxValue(511),
                                                ),
                                                v.description('Pseudonoise offset'),
                                              ),
                                            }),
                                            v.description('CDMA Network measurement'),
                                          ),
                                        ),
                                        v.maxLength(32),
                                      ),
                                      v.description('CDMA Network measurements (Optional)'),
                                    ),
                                  ),
                                  pilotpower: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(-142),
                                        v.maxValue(-49),
                                      ),
                                      v.description(
                                        'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                                      ),
                                    ),
                                  ),
                                  pnoffset: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(0),
                                        v.maxValue(511),
                                      ),
                                      v.description(
                                        'Pseudonoise offset (Optional, you must specify a value for this item when you specify a value for channel)',
                                      ),
                                    ),
                                  ),
                                  rz: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(0),
                                        v.maxValue(4095),
                                      ),
                                      v.description('Registration zone (Optional)'),
                                    ),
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
                                  timestamp: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                        ),
                                      ),
                                      v.description(
                                        'Time of the cell measurement (UTC) (Optional)',
                                      ),
                                    ),
                                  ),
                                }),
                                v.description('CDMA measurement'),
                              ),
                            ),
                            v.maxLength(16),
                          ),
                          v.description('CDMA cells'),
                        ),
                        country: v.pipe(
                          v.object({
                            mcc: v.pipe(
                              v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(999)),
                              v.description('Mobile Country Code'),
                            ),
                          }),
                          v.description(
                            'Indicates in which country the WLAN APs are located (in case cell data is not present in radio_observations)',
                          ),
                        ),
                        gps: v.pipe(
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
                                v.description(
                                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                ),
                              ),
                            ),
                          }),
                          v.description(
                            "Optionally supply this to improve HERE Tracking's positioning service by\ncontributing the scan data along with a GPS position.\n",
                          ),
                        ),
                        gsm: v.pipe(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.object({
                                  bcch: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(0),
                                        v.maxValue(1023),
                                      ),
                                      v.description(
                                        'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel) (Optional, you must specify a value for this item when you specify a value for bsic).',
                                      ),
                                    ),
                                  ),
                                  bsic: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(0),
                                        v.maxValue(63),
                                      ),
                                      v.description(
                                        'Base Station Identity Code (for instance, color code) (Optional, you must specify a value for this item when you specify a value for bcch).',
                                      ),
                                    ),
                                  ),
                                  cid: v.pipe(
                                    v.pipe(
                                      v.number(),
                                      v.integer(),
                                      v.minValue(0),
                                      v.maxValue(65535),
                                    ),
                                    v.description(
                                      'Cell Identifier, 16 bits. Mcc+mnc+lac+cid uniquely identifies the GSM cell.',
                                    ),
                                  ),
                                  lac: v.pipe(
                                    v.pipe(
                                      v.number(),
                                      v.integer(),
                                      v.minValue(1),
                                      v.maxValue(65535),
                                    ),
                                    v.description('Location Area Code'),
                                  ),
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
                                    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)),
                                    v.description('Mobile Network Code'),
                                  ),
                                  nmr: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.array(
                                          v.pipe(
                                            v.object({
                                              bcch: v.pipe(
                                                v.pipe(
                                                  v.number(),
                                                  v.integer(),
                                                  v.minValue(0),
                                                  v.maxValue(1023),
                                                ),
                                                v.description(
                                                  'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel)',
                                                ),
                                              ),
                                              bsic: v.pipe(
                                                v.pipe(
                                                  v.number(),
                                                  v.integer(),
                                                  v.minValue(0),
                                                  v.maxValue(63),
                                                ),
                                                v.description(
                                                  'Base Station Identity Code (for instance, color code)',
                                                ),
                                              ),
                                              cid: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.integer(),
                                                    v.minValue(0),
                                                    v.maxValue(65535),
                                                  ),
                                                  v.description('Cell Identifier (Optional)'),
                                                ),
                                              ),
                                              lac: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.integer(),
                                                    v.minValue(1),
                                                    v.maxValue(65535),
                                                  ),
                                                  v.description('Location Area Code (Optional)'),
                                                ),
                                              ),
                                              rxlevel: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.integer(),
                                                    v.minValue(-110),
                                                    v.maxValue(-25),
                                                  ),
                                                  v.description(
                                                    'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                                                  ),
                                                ),
                                              ),
                                            }),
                                            v.description('GSM Network measurement'),
                                          ),
                                        ),
                                        v.maxLength(16),
                                      ),
                                      v.description('Network measurements (Optional)'),
                                    ),
                                  ),
                                  rxlevel: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(-110),
                                        v.maxValue(-25),
                                      ),
                                      v.description(
                                        'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                                      ),
                                    ),
                                  ),
                                  ta: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(0),
                                        v.maxValue(63),
                                      ),
                                      v.description(
                                        'Timing advance (Optional). Expressed in the units of GSM bits equaling to 48/13 μs ~ 1107 meters.',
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
                                      v.description(
                                        'Time of the cell measurement (UTC) (Optional)',
                                      ),
                                    ),
                                  ),
                                }),
                                v.description('GSM measurement'),
                              ),
                            ),
                            v.maxLength(16),
                          ),
                          v.description('GSM cells (GERAN)'),
                        ),
                        lte: v.pipe(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.object({
                                  cid: v.pipe(
                                    v.pipe(
                                      v.number(),
                                      v.integer(),
                                      v.minValue(0),
                                      v.maxValue(268435455),
                                    ),
                                    v.description(
                                      'E-UTRA Cell Identifier, 28 bits (20 bits eNodeB and 8 bits Cell id). Mcc+mnc+cid uniquely identifies the LTE cell, tac is optional.',
                                    ),
                                  ),
                                  earfcn: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(0),
                                        v.maxValue(65535),
                                      ),
                                      v.description(
                                        'Evolved Absolute Radio Frequency Channel (Optional, you must specify a value for this item when you specify a value for pci)',
                                      ),
                                    ),
                                  ),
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
                                    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)),
                                    v.description('Mobile Network Code'),
                                  ),
                                  nmr: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.array(
                                          v.pipe(
                                            v.object({
                                              cid: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.integer(),
                                                    v.minValue(0),
                                                    v.maxValue(268435455),
                                                  ),
                                                  v.description(
                                                    'E-UTRA Cell Identifier (Optional)',
                                                  ),
                                                ),
                                              ),
                                              earfcn: v.pipe(
                                                v.pipe(
                                                  v.number(),
                                                  v.integer(),
                                                  v.minValue(0),
                                                  v.maxValue(65535),
                                                ),
                                                v.description(
                                                  'Evolved Absolute Radio Frequency Channel',
                                                ),
                                              ),
                                              pci: v.pipe(
                                                v.pipe(
                                                  v.number(),
                                                  v.integer(),
                                                  v.minValue(0),
                                                  v.maxValue(503),
                                                ),
                                                v.description('Physical Cell Identity'),
                                              ),
                                              rsrp: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.integer(),
                                                    v.minValue(-140),
                                                    v.maxValue(-44),
                                                  ),
                                                  v.description(
                                                    'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                                                  ),
                                                ),
                                              ),
                                              rsrq: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.minValue(-19.5),
                                                    v.maxValue(-3),
                                                  ),
                                                  v.description(
                                                    'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                                                  ),
                                                ),
                                              ),
                                            }),
                                            v.description('LTE Network measurement'),
                                          ),
                                        ),
                                        v.maxLength(16),
                                      ),
                                      v.description('Network measurements (Optional)'),
                                    ),
                                  ),
                                  pci: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(0),
                                        v.maxValue(503),
                                      ),
                                      v.description(
                                        'Physical Cell Identity (Optional, you must specify a value for this item when you specify a value for earfcn)',
                                      ),
                                    ),
                                  ),
                                  rsrp: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(-140),
                                        v.maxValue(-44),
                                      ),
                                      v.description(
                                        'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                                      ),
                                    ),
                                  ),
                                  rsrq: v.optional(
                                    v.pipe(
                                      v.pipe(v.number(), v.minValue(-19.5), v.maxValue(-3)),
                                      v.description(
                                        'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                                      ),
                                    ),
                                  ),
                                  ta: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(0),
                                        v.maxValue(1282),
                                      ),
                                      v.description(
                                        'Timing Advance (Optional). Expressed in the units of 16*Ts (16 Basic time units) = 16/(15000*2048) seconds ~ 156meters. For reference see TS 36.213 and 36.211.',
                                      ),
                                    ),
                                  ),
                                  tac: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(0),
                                        v.maxValue(65535),
                                      ),
                                      v.description('Tracking Area Code (Optional)'),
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
                                      v.description(
                                        'Time of the cell measurement (UTC) (Optional)',
                                      ),
                                    ),
                                  ),
                                }),
                                v.description('LTE measurement'),
                              ),
                            ),
                            v.maxLength(16),
                          ),
                          v.description('LTE cells (E-UTRA, 4G)'),
                        ),
                        tdscdma: v.pipe(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.object({
                                  cellparams: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(0),
                                        v.maxValue(127),
                                      ),
                                      v.description(
                                        'Cell Parameters ID (CDMA Spreading Code ID) (Optional, you must specify a value for this item when you specify a value for uarfcn).',
                                      ),
                                    ),
                                  ),
                                  cid: v.pipe(
                                    v.pipe(
                                      v.number(),
                                      v.integer(),
                                      v.minValue(0),
                                      v.maxValue(268435455),
                                    ),
                                    v.description(
                                      'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the TDSCDMA cell, lac is optional.',
                                    ),
                                  ),
                                  lac: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(1),
                                        v.maxValue(65535),
                                      ),
                                      v.description('Location Area Code (Optional)'),
                                    ),
                                  ),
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
                                    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)),
                                    v.description('Mobile Network Code'),
                                  ),
                                  nmr: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.array(
                                          v.pipe(
                                            v.object({
                                              cellparams: v.pipe(
                                                v.pipe(
                                                  v.number(),
                                                  v.integer(),
                                                  v.minValue(0),
                                                  v.maxValue(127),
                                                ),
                                                v.description(
                                                  'Cell Parameters ID (CDMA Spreading Code ID)',
                                                ),
                                              ),
                                              cid: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.integer(),
                                                    v.minValue(0),
                                                    v.maxValue(268435455),
                                                  ),
                                                  v.description(
                                                    'Cell Identifier (uc-id) (Optional)',
                                                  ),
                                                ),
                                              ),
                                              pathloss: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.integer(),
                                                    v.minValue(46),
                                                    v.maxValue(158),
                                                  ),
                                                  v.description(
                                                    'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                                                  ),
                                                ),
                                              ),
                                              rscp: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.integer(),
                                                    v.minValue(-120),
                                                    v.maxValue(-25),
                                                  ),
                                                  v.description(
                                                    'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                                                  ),
                                                ),
                                              ),
                                              uarfcn: v.pipe(
                                                v.pipe(
                                                  v.number(),
                                                  v.integer(),
                                                  v.minValue(0),
                                                  v.maxValue(16383),
                                                ),
                                                v.description(
                                                  'Carrier frequency of a UTRA-TDD Serving Cell',
                                                ),
                                              ),
                                            }),
                                            v.description('TD-SCDMA Network measurement'),
                                          ),
                                        ),
                                        v.maxLength(256),
                                      ),
                                      v.description(
                                        'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
                                      ),
                                    ),
                                  ),
                                  pathloss: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(46),
                                        v.maxValue(158),
                                      ),
                                      v.description(
                                        'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                                      ),
                                    ),
                                  ),
                                  rscp: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(-120),
                                        v.maxValue(-25),
                                      ),
                                      v.description(
                                        'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                                      ),
                                    ),
                                  ),
                                  ta: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(0),
                                        v.maxValue(1530),
                                      ),
                                      v.description(
                                        'Timing advance (Optional). Round-Trip distance presented in the units of 4*c/7.68e6 ~156 meters. That is, the scaling factor is 4 times the chip length at chip rate of 7.68 Mchips/s. Note that at chip rates 1.28 Mchips/s and 3.84 Mchips/s you need to scale according to chip length of 7.68 Mchips/s, that is, multiply by 6 or 2 if needed.',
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
                                      v.description(
                                        'Time of the cell measurement (UTC) (Optional)',
                                      ),
                                    ),
                                  ),
                                  uarfcn: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(0),
                                        v.maxValue(16383),
                                      ),
                                      v.description(
                                        'Carrier frequency of a UTRA-TDD Serving Cell (Optional, you must specify a value for this item when you specify a value for cellparams).',
                                      ),
                                    ),
                                  ),
                                }),
                                v.description('TD-SCDMA measurement'),
                              ),
                            ),
                            v.maxLength(16),
                          ),
                          v.description('TD-SCDMA cell (UTRA-TDD, 3G UMTS TDD)'),
                        ),
                        wcdma: v.pipe(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.object({
                                  cid: v.pipe(
                                    v.pipe(
                                      v.number(),
                                      v.integer(),
                                      v.minValue(0),
                                      v.maxValue(268435455),
                                    ),
                                    v.description(
                                      'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the WCDMA cell, lac is optional.',
                                    ),
                                  ),
                                  lac: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(1),
                                        v.maxValue(65535),
                                      ),
                                      v.description('Location Area Code (Optional)'),
                                    ),
                                  ),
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
                                    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)),
                                    v.description('Mobile Network Code'),
                                  ),
                                  nmr: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.array(
                                          v.pipe(
                                            v.object({
                                              cid: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.integer(),
                                                    v.minValue(0),
                                                    v.maxValue(268435455),
                                                  ),
                                                  v.description(
                                                    'UTRAN Cell Identifier (uc-id) (Optional)',
                                                  ),
                                                ),
                                              ),
                                              pathloss: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.integer(),
                                                    v.minValue(46),
                                                    v.maxValue(158),
                                                  ),
                                                  v.description('UTRAN path loss (dB) (Optional).'),
                                                ),
                                              ),
                                              psc: v.pipe(
                                                v.pipe(
                                                  v.number(),
                                                  v.integer(),
                                                  v.minValue(0),
                                                  v.maxValue(511),
                                                ),
                                                v.description(
                                                  'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel)',
                                                ),
                                              ),
                                              rscp: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.integer(),
                                                    v.minValue(-120),
                                                    v.maxValue(-25),
                                                  ),
                                                  v.description(
                                                    'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                                                  ),
                                                ),
                                              ),
                                              uarfcndl: v.pipe(
                                                v.pipe(
                                                  v.number(),
                                                  v.integer(),
                                                  v.minValue(0),
                                                  v.maxValue(16383),
                                                ),
                                                v.description(
                                                  'Downlink frequency of a UTRA-FDD Serving Cell',
                                                ),
                                              ),
                                            }),
                                            v.description('WCDMA Network measurement'),
                                          ),
                                        ),
                                        v.maxLength(256),
                                      ),
                                      v.description(
                                        'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
                                      ),
                                    ),
                                  ),
                                  pathloss: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(46),
                                        v.maxValue(158),
                                      ),
                                      v.description('UTRAN path loss (dB) (Optional).'),
                                    ),
                                  ),
                                  psc: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(0),
                                        v.maxValue(511),
                                      ),
                                      v.description(
                                        'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel) (Optional, you must specify a value for this item when you specify a value for uarfcndl).',
                                      ),
                                    ),
                                  ),
                                  rscp: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(-120),
                                        v.maxValue(-25),
                                      ),
                                      v.description(
                                        'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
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
                                      v.description(
                                        'Time of the cell measurement (UTC) (Optional)',
                                      ),
                                    ),
                                  ),
                                  uarfcndl: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(0),
                                        v.maxValue(16383),
                                      ),
                                      v.description(
                                        'Downlink frequency of a UTRA-FDD Serving Cell (Optional, you must specify a value for this item when you specify a value for psc).',
                                      ),
                                    ),
                                  ),
                                }),
                                v.description('WCDMA measurement'),
                              ),
                            ),
                            v.maxLength(16),
                          ),
                          v.description('WCDMA cells (UTRA-FDD, 3G UMTS)'),
                        ),
                        wlan: v.pipe(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.object({
                                  band: v.optional(
                                    v.pipe(
                                      v.union([v.literal(2.4), v.literal(3.65), v.literal(5)]),
                                      v.description(
                                        'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                                      ),
                                    ),
                                  ),
                                  mac: v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                                      ),
                                    ),
                                    v.description(
                                      "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                                    ),
                                  ),
                                  powrx: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(-128),
                                        v.maxValue(0),
                                      ),
                                      v.description(
                                        'Received signal level (dBm) at the terminal (Optional)',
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
                                      v.description(
                                        'Time of the wlan measurement (UTC) (Optional)',
                                      ),
                                    ),
                                  ),
                                }),
                                v.description('WLAN measurement'),
                              ),
                            ),
                            v.maxLength(128),
                          ),
                          v.description('WLAN access points'),
                        ),
                      }),
                    ),
                    v.description(
                      'Radio measurements used for positioning or radio map contribution.\n',
                    ),
                  ),
                ),
                system: v.optional(
                  v.pipe(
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
                ),
                timestamp: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
                  v.description(
                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nSpecifies the time the device telemetry measurements were taken.\n',
                  ),
                ),
              }),
              v.partial(
                v.object({
                  id: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                    v.description('Tracking ID or application specific external ID.'),
                  ),
                }),
              ),
            ]),
          ),
        }),
        v.metadata({
          examples: [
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
      v.pipe(
        v.partial(v.object({ message: v.pipe(v.string(), v.description('Health status')) })),
        v.metadata({ examples: [{ message: 'healthy' }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Version: t.procedure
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
})
