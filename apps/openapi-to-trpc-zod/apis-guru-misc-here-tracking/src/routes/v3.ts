import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const v3Router = t.router({
  postV3: t.procedure
    .input(
      z.object({
        async: z.boolean().default(false).exactOptional(),
        appId: z
          .string()
          .meta({
            description:
              "The user's project appId. Used together with an external ID to identify the virtual device.",
          })
          .exactOptional(),
        data: z.array(
          z.object({
            payload: z
              .object({})
              .meta({ description: 'A free format JSON object.\nThe maximum size is 1000B.\n' })
              .exactOptional(),
            position: z
              .object({
                accuracy: z
                  .number()
                  .min(0)
                  .meta({
                    description:
                      "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                  }),
                alt: z
                  .number()
                  .meta({
                    description:
                      'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                  })
                  .exactOptional(),
                altaccuracy: z
                  .number()
                  .min(0)
                  .meta({
                    description:
                      "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                  })
                  .exactOptional(),
                confidence: z
                  .int()
                  .min(50)
                  .max(95)
                  .meta({
                    description:
                      'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                  })
                  .exactOptional(),
                floor: z
                  .object({
                    id: z.string().meta({ description: 'The building id' }),
                    level: z
                      .number()
                      .min(-999)
                      .max(999)
                      .meta({ description: 'The floor in the building in integer format' }),
                    name: z.string().meta({ description: 'The building name' }),
                  })
                  .meta({ description: 'The building where the measurements were taken' })
                  .exactOptional(),
                heading: z
                  .int()
                  .min(0)
                  .max(359)
                  .meta({
                    description:
                      'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                  })
                  .exactOptional(),
                lat: z
                  .number()
                  .min(-90)
                  .max(90)
                  .meta({
                    description:
                      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                  }),
                lng: z
                  .number()
                  .min(-180)
                  .max(180)
                  .meta({
                    description:
                      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                  }),
                satellitecount: z
                  .int()
                  .min(1)
                  .max(50)
                  .meta({
                    description:
                      "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                  })
                  .exactOptional(),
                speed: z
                  .int()
                  .min(0)
                  .meta({
                    description:
                      'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                  })
                  .exactOptional(),
                timestamp: z
                  .int()
                  .min(2)
                  .max(4102448400000)
                  .meta({ description: 'Timestamp of the position' })
                  .exactOptional(),
                type: z
                  .string()
                  .meta({
                    description:
                      "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                  })
                  .exactOptional(),
                wlancount: z
                  .int()
                  .min(1)
                  .max(254)
                  .meta({
                    description:
                      "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The device location' })
              .exactOptional(),
            scan: z
              .object({
                bt: z
                  .array(
                    z
                      .object({
                        eddystoneId: z
                          .string()
                          .length(24)
                          .meta({
                            description:
                              'Full Identifier as Base64 string. A combination of 10-byte Namespace component and a 6-byte Instance component',
                          })
                          .exactOptional(),
                        iBeaconId: z
                          .string()
                          .length(28)
                          .meta({
                            description:
                              'Full Identifier as Base64 string. A combination of 16-byte UUID + 2-byte major + 2-byte minor',
                          })
                          .exactOptional(),
                        mac: z
                          .string()
                          .regex(
                            /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                          )
                          .meta({
                            description:
                              'The MAC address of the Bluetooth access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. For privacy reasons positioning based on a single Bluetooth AP is not possible. There must be at least one other matching WLAN or Bluetooth access point. Either MAC, EddystoneId, or iBeaconId is required.',
                          })
                          .exactOptional(),
                        rss: z
                          .int()
                          .min(-128)
                          .max(0)
                          .meta({ description: 'Received signal strength (dBm) at the terminal' }),
                        timestamp: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'Time of the measurement (UTC)' })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Bluetooth measurement. In addition to rss, one of mac, eddystoneId, or iBeaconId is required.',
                      }),
                  )
                  .max(128)
                  .meta({ description: 'Bluetooth access points' })
                  .exactOptional(),
                cdma: z
                  .array(
                    z
                      .object({
                        baselat: z
                          .number()
                          .min(-90)
                          .max(90)
                          .meta({ description: 'Base station latitude (Optional)' })
                          .exactOptional(),
                        baselng: z
                          .number()
                          .min(-180)
                          .max(180)
                          .meta({ description: 'Base station longitude (Optional)' })
                          .exactOptional(),
                        bsid: z
                          .int()
                          .min(0)
                          .max(65535)
                          .meta({ description: 'Base Station ID, BID' }),
                        channel: z
                          .int()
                          .min(0)
                          .max(2047)
                          .meta({
                            description:
                              'CDMA channel frequency (Optional, you must specify a value for this item when you specify a value for pnoffset)',
                          })
                          .exactOptional(),
                        nid: z.int().min(0).max(65535).meta({ description: 'Network Id, NID' }),
                        nmr: z
                          .array(
                            z
                              .object({
                                bsid: z
                                  .int()
                                  .min(0)
                                  .max(65535)
                                  .meta({ description: 'Base Station ID (Optional)' })
                                  .exactOptional(),
                                channel: z
                                  .int()
                                  .min(0)
                                  .max(2047)
                                  .meta({ description: 'CDMA channel frequency' }),
                                frequency: z
                                  .int()
                                  .min(0)
                                  .max(2047)
                                  .meta({ description: "Deprecated. Use 'channel' instead." })
                                  .exactOptional(),
                                pilotpower: z
                                  .int()
                                  .min(-142)
                                  .max(-49)
                                  .meta({
                                    description:
                                      'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                                  })
                                  .exactOptional(),
                                pnoffset: z
                                  .int()
                                  .min(0)
                                  .max(511)
                                  .meta({ description: 'Pseudonoise offset' }),
                              })
                              .meta({ description: 'CDMA Network measurement' }),
                          )
                          .max(32)
                          .meta({ description: 'CDMA Network measurements (Optional)' })
                          .exactOptional(),
                        pilotpower: z
                          .int()
                          .min(-142)
                          .max(-49)
                          .meta({
                            description:
                              'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                          })
                          .exactOptional(),
                        pnoffset: z
                          .int()
                          .min(0)
                          .max(511)
                          .meta({
                            description:
                              'Pseudonoise offset (Optional, you must specify a value for this item when you specify a value for channel)',
                          })
                          .exactOptional(),
                        rz: z
                          .int()
                          .min(0)
                          .max(4095)
                          .meta({ description: 'Registration zone (Optional)' })
                          .exactOptional(),
                        sid: z.int().min(1).max(32767).meta({ description: 'System Id, SID' }),
                        timestamp: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'Time of the cell measurement (UTC) (Optional)' })
                          .exactOptional(),
                      })
                      .meta({ description: 'CDMA measurement' }),
                  )
                  .max(16)
                  .meta({ description: 'CDMA cells' })
                  .exactOptional(),
                country: z
                  .object({
                    mcc: z.int().min(200).max(999).meta({ description: 'Mobile Country Code' }),
                  })
                  .meta({
                    description:
                      'Indicates in which country the WLAN APs are located (in case cell data is not present in radio_observations)',
                  })
                  .exactOptional(),
                gps: z
                  .object({
                    accuracy: z
                      .number()
                      .min(0)
                      .meta({
                        description:
                          "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                      }),
                    alt: z
                      .number()
                      .meta({
                        description:
                          'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                      })
                      .exactOptional(),
                    altaccuracy: z
                      .number()
                      .min(0)
                      .meta({
                        description:
                          "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                      })
                      .exactOptional(),
                    heading: z
                      .int()
                      .min(0)
                      .max(359)
                      .meta({
                        description:
                          'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                      })
                      .exactOptional(),
                    lat: z
                      .number()
                      .min(-90)
                      .max(90)
                      .meta({
                        description:
                          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                      }),
                    lng: z
                      .number()
                      .min(-180)
                      .max(180)
                      .meta({
                        description:
                          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                      }),
                    satellitecount: z
                      .int()
                      .min(1)
                      .max(50)
                      .meta({
                        description:
                          "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                      })
                      .exactOptional(),
                    speed: z
                      .int()
                      .min(0)
                      .meta({
                        description:
                          'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                      })
                      .exactOptional(),
                    timestamp: z
                      .int()
                      .min(2)
                      .max(4102448400000)
                      .meta({
                        description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      "Optionally supply this to improve HERE Tracking's positioning service by\ncontributing the scan data along with a GPS position.\n",
                  })
                  .exactOptional(),
                gsm: z
                  .array(
                    z
                      .object({
                        bcch: z
                          .int()
                          .min(0)
                          .max(1023)
                          .meta({
                            description:
                              'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel) (Optional, you must specify a value for this item when you specify a value for bsic).',
                          })
                          .exactOptional(),
                        bsic: z
                          .int()
                          .min(0)
                          .max(63)
                          .meta({
                            description:
                              'Base Station Identity Code (for instance, color code) (Optional, you must specify a value for this item when you specify a value for bcch).',
                          })
                          .exactOptional(),
                        cid: z
                          .int()
                          .min(0)
                          .max(65535)
                          .meta({
                            description:
                              'Cell Identifier, 16 bits. Mcc+mnc+lac+cid uniquely identifies the GSM cell.',
                          }),
                        lac: z.int().min(1).max(65535).meta({ description: 'Location Area Code' }),
                        mcc: z.int().min(200).max(999).meta({ description: 'Mobile Country Code' }),
                        mnc: z.int().min(0).max(999).meta({ description: 'Mobile Network Code' }),
                        nmr: z
                          .array(
                            z
                              .object({
                                bcch: z
                                  .int()
                                  .min(0)
                                  .max(1023)
                                  .meta({
                                    description:
                                      'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel)',
                                  }),
                                bsic: z
                                  .int()
                                  .min(0)
                                  .max(63)
                                  .meta({
                                    description:
                                      'Base Station Identity Code (for instance, color code)',
                                  }),
                                cid: z
                                  .int()
                                  .min(0)
                                  .max(65535)
                                  .meta({ description: 'Cell Identifier (Optional)' })
                                  .exactOptional(),
                                lac: z
                                  .int()
                                  .min(1)
                                  .max(65535)
                                  .meta({ description: 'Location Area Code (Optional)' })
                                  .exactOptional(),
                                rxlevel: z
                                  .int()
                                  .min(-110)
                                  .max(-25)
                                  .meta({
                                    description:
                                      'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                                  })
                                  .exactOptional(),
                              })
                              .meta({ description: 'GSM Network measurement' }),
                          )
                          .max(16)
                          .meta({ description: 'Network measurements (Optional)' })
                          .exactOptional(),
                        rxlevel: z
                          .int()
                          .min(-110)
                          .max(-25)
                          .meta({
                            description:
                              'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                          })
                          .exactOptional(),
                        ta: z
                          .int()
                          .min(0)
                          .max(63)
                          .meta({
                            description:
                              'Timing advance (Optional). Expressed in the units of GSM bits equaling to 48/13 μs ~ 1107 meters.',
                          })
                          .exactOptional(),
                        timestamp: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'Time of the cell measurement (UTC) (Optional)' })
                          .exactOptional(),
                      })
                      .meta({ description: 'GSM measurement' }),
                  )
                  .max(16)
                  .meta({ description: 'GSM cells (GERAN)' })
                  .exactOptional(),
                lte: z
                  .array(
                    z
                      .object({
                        cid: z
                          .int()
                          .min(0)
                          .max(268435455)
                          .meta({
                            description:
                              'E-UTRA Cell Identifier, 28 bits (20 bits eNodeB and 8 bits Cell id). Mcc+mnc+cid uniquely identifies the LTE cell, tac is optional.',
                          }),
                        earfcn: z
                          .int()
                          .min(0)
                          .max(65535)
                          .meta({
                            description:
                              'Evolved Absolute Radio Frequency Channel (Optional, you must specify a value for this item when you specify a value for pci)',
                          })
                          .exactOptional(),
                        mcc: z.int().min(200).max(999).meta({ description: 'Mobile Country Code' }),
                        mnc: z.int().min(0).max(999).meta({ description: 'Mobile Network Code' }),
                        nmr: z
                          .array(
                            z
                              .object({
                                cid: z
                                  .int()
                                  .min(0)
                                  .max(268435455)
                                  .meta({ description: 'E-UTRA Cell Identifier (Optional)' })
                                  .exactOptional(),
                                earfcn: z
                                  .int()
                                  .min(0)
                                  .max(65535)
                                  .meta({
                                    description: 'Evolved Absolute Radio Frequency Channel',
                                  }),
                                pci: z
                                  .int()
                                  .min(0)
                                  .max(503)
                                  .meta({ description: 'Physical Cell Identity' }),
                                rsrp: z
                                  .int()
                                  .min(-140)
                                  .max(-44)
                                  .meta({
                                    description:
                                      'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                                  })
                                  .exactOptional(),
                                rsrq: z
                                  .number()
                                  .min(-19.5)
                                  .max(-3)
                                  .meta({
                                    description:
                                      'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                                  })
                                  .exactOptional(),
                              })
                              .meta({ description: 'LTE Network measurement' }),
                          )
                          .max(16)
                          .meta({ description: 'Network measurements (Optional)' })
                          .exactOptional(),
                        pci: z
                          .int()
                          .min(0)
                          .max(503)
                          .meta({
                            description:
                              'Physical Cell Identity (Optional, you must specify a value for this item when you specify a value for earfcn)',
                          })
                          .exactOptional(),
                        rsrp: z
                          .int()
                          .min(-140)
                          .max(-44)
                          .meta({
                            description:
                              'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                          })
                          .exactOptional(),
                        rsrq: z
                          .number()
                          .min(-19.5)
                          .max(-3)
                          .meta({
                            description:
                              'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                          })
                          .exactOptional(),
                        ta: z
                          .int()
                          .min(0)
                          .max(1282)
                          .meta({
                            description:
                              'Timing Advance (Optional). Expressed in the units of 16*Ts (16 Basic time units) = 16/(15000*2048) seconds ~ 156meters. For reference see TS 36.213 and 36.211.',
                          })
                          .exactOptional(),
                        tac: z
                          .int()
                          .min(0)
                          .max(65535)
                          .meta({ description: 'Tracking Area Code (Optional)' })
                          .exactOptional(),
                        timestamp: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'Time of the cell measurement (UTC) (Optional)' })
                          .exactOptional(),
                      })
                      .meta({ description: 'LTE measurement' }),
                  )
                  .max(16)
                  .meta({ description: 'LTE cells (E-UTRA, 4G)' })
                  .exactOptional(),
                tdscdma: z
                  .array(
                    z
                      .object({
                        cellparams: z
                          .int()
                          .min(0)
                          .max(127)
                          .meta({
                            description:
                              'Cell Parameters ID (CDMA Spreading Code ID) (Optional, you must specify a value for this item when you specify a value for uarfcn).',
                          })
                          .exactOptional(),
                        cid: z
                          .int()
                          .min(0)
                          .max(268435455)
                          .meta({
                            description:
                              'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the TDSCDMA cell, lac is optional.',
                          }),
                        lac: z
                          .int()
                          .min(1)
                          .max(65535)
                          .meta({ description: 'Location Area Code (Optional)' })
                          .exactOptional(),
                        mcc: z.int().min(200).max(999).meta({ description: 'Mobile Country Code' }),
                        mnc: z.int().min(0).max(999).meta({ description: 'Mobile Network Code' }),
                        nmr: z
                          .array(
                            z
                              .object({
                                cellparams: z
                                  .int()
                                  .min(0)
                                  .max(127)
                                  .meta({
                                    description: 'Cell Parameters ID (CDMA Spreading Code ID)',
                                  }),
                                cid: z
                                  .int()
                                  .min(0)
                                  .max(268435455)
                                  .meta({ description: 'Cell Identifier (uc-id) (Optional)' })
                                  .exactOptional(),
                                pathloss: z
                                  .int()
                                  .min(46)
                                  .max(158)
                                  .meta({
                                    description:
                                      'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                                  })
                                  .exactOptional(),
                                rscp: z
                                  .int()
                                  .min(-120)
                                  .max(-25)
                                  .meta({
                                    description:
                                      'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                                  })
                                  .exactOptional(),
                                uarfcn: z
                                  .int()
                                  .min(0)
                                  .max(16383)
                                  .meta({
                                    description: 'Carrier frequency of a UTRA-TDD Serving Cell',
                                  }),
                              })
                              .meta({ description: 'TD-SCDMA Network measurement' }),
                          )
                          .max(256)
                          .meta({
                            description:
                              'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
                          })
                          .exactOptional(),
                        pathloss: z
                          .int()
                          .min(46)
                          .max(158)
                          .meta({
                            description:
                              'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                          })
                          .exactOptional(),
                        rscp: z
                          .int()
                          .min(-120)
                          .max(-25)
                          .meta({
                            description:
                              'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                          })
                          .exactOptional(),
                        ta: z
                          .int()
                          .min(0)
                          .max(1530)
                          .meta({
                            description:
                              'Timing advance (Optional). Round-Trip distance presented in the units of 4*c/7.68e6 ~156 meters. That is, the scaling factor is 4 times the chip length at chip rate of 7.68 Mchips/s. Note that at chip rates 1.28 Mchips/s and 3.84 Mchips/s you need to scale according to chip length of 7.68 Mchips/s, that is, multiply by 6 or 2 if needed.',
                          })
                          .exactOptional(),
                        timestamp: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'Time of the cell measurement (UTC) (Optional)' })
                          .exactOptional(),
                        uarfcn: z
                          .int()
                          .min(0)
                          .max(16383)
                          .meta({
                            description:
                              'Carrier frequency of a UTRA-TDD Serving Cell (Optional, you must specify a value for this item when you specify a value for cellparams).',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'TD-SCDMA measurement' }),
                  )
                  .max(16)
                  .meta({ description: 'TD-SCDMA cell (UTRA-TDD, 3G UMTS TDD)' })
                  .exactOptional(),
                wcdma: z
                  .array(
                    z
                      .object({
                        cid: z
                          .int()
                          .min(0)
                          .max(268435455)
                          .meta({
                            description:
                              'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the WCDMA cell, lac is optional.',
                          }),
                        lac: z
                          .int()
                          .min(1)
                          .max(65535)
                          .meta({ description: 'Location Area Code (Optional)' })
                          .exactOptional(),
                        mcc: z.int().min(200).max(999).meta({ description: 'Mobile Country Code' }),
                        mnc: z.int().min(0).max(999).meta({ description: 'Mobile Network Code' }),
                        nmr: z
                          .array(
                            z
                              .object({
                                cid: z
                                  .int()
                                  .min(0)
                                  .max(268435455)
                                  .meta({ description: 'UTRAN Cell Identifier (uc-id) (Optional)' })
                                  .exactOptional(),
                                pathloss: z
                                  .int()
                                  .min(46)
                                  .max(158)
                                  .meta({ description: 'UTRAN path loss (dB) (Optional).' })
                                  .exactOptional(),
                                psc: z
                                  .int()
                                  .min(0)
                                  .max(511)
                                  .meta({
                                    description:
                                      'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel)',
                                  }),
                                rscp: z
                                  .int()
                                  .min(-120)
                                  .max(-25)
                                  .meta({
                                    description:
                                      'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                                  })
                                  .exactOptional(),
                                uarfcndl: z
                                  .int()
                                  .min(0)
                                  .max(16383)
                                  .meta({
                                    description: 'Downlink frequency of a UTRA-FDD Serving Cell',
                                  }),
                              })
                              .meta({ description: 'WCDMA Network measurement' }),
                          )
                          .max(256)
                          .meta({
                            description:
                              'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
                          })
                          .exactOptional(),
                        pathloss: z
                          .int()
                          .min(46)
                          .max(158)
                          .meta({ description: 'UTRAN path loss (dB) (Optional).' })
                          .exactOptional(),
                        psc: z
                          .int()
                          .min(0)
                          .max(511)
                          .meta({
                            description:
                              'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel) (Optional, you must specify a value for this item when you specify a value for uarfcndl).',
                          })
                          .exactOptional(),
                        rscp: z
                          .int()
                          .min(-120)
                          .max(-25)
                          .meta({
                            description:
                              'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                          })
                          .exactOptional(),
                        timestamp: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'Time of the cell measurement (UTC) (Optional)' })
                          .exactOptional(),
                        uarfcndl: z
                          .int()
                          .min(0)
                          .max(16383)
                          .meta({
                            description:
                              'Downlink frequency of a UTRA-FDD Serving Cell (Optional, you must specify a value for this item when you specify a value for psc).',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'WCDMA measurement' }),
                  )
                  .max(16)
                  .meta({ description: 'WCDMA cells (UTRA-FDD, 3G UMTS)' })
                  .exactOptional(),
                wlan: z
                  .array(
                    z
                      .object({
                        band: z
                          .union([z.literal(2.4), z.literal(3.65), z.literal(5)])
                          .meta({
                            description:
                              'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                          })
                          .exactOptional(),
                        mac: z
                          .string()
                          .regex(
                            /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                          )
                          .meta({
                            description:
                              "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                          }),
                        powrx: z
                          .int()
                          .min(-128)
                          .max(0)
                          .meta({
                            description: 'Received signal level (dBm) at the terminal (Optional)',
                          })
                          .exactOptional(),
                        timestamp: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'Time of the wlan measurement (UTC) (Optional)' })
                          .exactOptional(),
                      })
                      .meta({ description: 'WLAN measurement' }),
                  )
                  .max(128)
                  .meta({ description: 'WLAN access points' })
                  .exactOptional(),
              })
              .meta({
                description: 'Radio measurements used for positioning or radio map contribution.\n',
              })
              .exactOptional(),
            system: z
              .object({
                client: z
                  .object({
                    accelerometerSensorRange: z
                      .array(z.int().min(-1000).max(1000))
                      .max(5)
                      .meta({
                        description:
                          'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                      })
                      .exactOptional(),
                    diagnosticscode: z
                      .number()
                      .meta({ description: 'Device diagnostics code.' })
                      .exactOptional(),
                    diskquota: z
                      .number()
                      .min(0)
                      .meta({ description: 'Available disk quota in kilobytes.' })
                      .exactOptional(),
                    firmware: z
                      .string()
                      .min(1)
                      .max(150)
                      .meta({ description: 'Device firmware version information' })
                      .exactOptional(),
                    hasAccelerometerSensor: z
                      .boolean()
                      .meta({
                        description: 'True if a device has a sensor to measure acceleration.',
                      })
                      .exactOptional(),
                    hasAttachSensor: z
                      .boolean()
                      .meta({
                        description:
                          'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                      })
                      .exactOptional(),
                    hasHumiditySensor: z
                      .boolean()
                      .meta({ description: 'True if a device has a sensor to measure humidity.' })
                      .exactOptional(),
                    hasNoBattery: z
                      .boolean()
                      .meta({ description: 'False if a device has a battery.' })
                      .exactOptional(),
                    hasPressureSensor: z
                      .boolean()
                      .meta({ description: 'True if a device has a sensor to measure pressure.' })
                      .exactOptional(),
                    hasTamperSensor: z
                      .boolean()
                      .meta({
                        description:
                          'True if a device has a sensor to detect if device is disassembled.',
                      })
                      .exactOptional(),
                    hasTemperatureSensor: z
                      .boolean()
                      .meta({
                        description: 'True if a device has a sensor to measure temperature.',
                      })
                      .exactOptional(),
                    homenetwork: z
                      .array(
                        z
                          .object({
                            mcc: z
                              .int()
                              .min(200)
                              .max(999)
                              .meta({ description: 'Mobile Country Code' })
                              .exactOptional(),
                            mnc: z
                              .int()
                              .min(0)
                              .max(999)
                              .meta({ description: 'Mobile Network Code' })
                              .exactOptional(),
                            nid: z
                              .int()
                              .min(0)
                              .max(65535)
                              .meta({ description: 'Network Id, NID' })
                              .exactOptional(),
                            sid: z
                              .int()
                              .min(1)
                              .max(32767)
                              .meta({ description: 'System Id, SID' })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                          }),
                      )
                      .max(2)
                      .meta({
                        description:
                          'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                      })
                      .exactOptional(),
                    manufacturer: z
                      .string()
                      .min(2)
                      .max(50)
                      .meta({ description: 'Manufacturer of the device (hardware)' })
                      .exactOptional(),
                    model: z
                      .string()
                      .min(1)
                      .max(50)
                      .meta({ description: 'Model of the device (hardware)' })
                      .exactOptional(),
                    modules: z
                      .array(
                        z
                          .object({
                            firmwareVersion: z
                              .string()
                              .min(3)
                              .max(60)
                              .meta({ description: 'Installed firmware version' })
                              .exactOptional(),
                            manufacturer: z
                              .string()
                              .min(2)
                              .max(50)
                              .meta({ description: 'Manufacturer name' })
                              .exactOptional(),
                            model: z
                              .string()
                              .min(1)
                              .max(50)
                              .meta({ description: 'Model or chip name' })
                              .exactOptional(),
                          })
                          .meta({ description: 'Software information of an updateable chip.' }),
                      )
                      .max(10)
                      .meta({ description: 'Software information of all updateable chips.' })
                      .exactOptional(),
                    name: z
                      .string()
                      .min(3)
                      .max(50)
                      .meta({ description: 'Name of the client software accessing the HERE API' })
                      .exactOptional(),
                    platform: z
                      .string()
                      .min(3)
                      .max(50)
                      .meta({
                        description:
                          'Software platform information of the device, for example operating system name and version.',
                      })
                      .exactOptional(),
                    version: z
                      .string()
                      .min(3)
                      .max(60)
                      .meta({
                        description:
                          'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Information about the client device.\n',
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
                  })
                  .exactOptional(),
                iccid: z
                  .string()
                  .min(18)
                  .max(22)
                  .meta({ description: 'SIM card integrated circuit card identifier (ICCID)' })
                  .exactOptional(),
                imsi: z
                  .string()
                  .regex(/^[0-9]{1,15}$/)
                  .meta({
                    description: "The IMSI of the device's SIM card.\n",
                    examples: ['123456789012345'],
                  })
                  .exactOptional(),
                mode: z
                  .enum(['unknown', 'normal', 'flight', 'transport', 'sleep'])
                  .meta({
                    description:
                      "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                  })
                  .exactOptional(),
                phoneNumber: z
                  .string()
                  .regex(/^\+[1-9]\d{1,14}$/)
                  .meta({
                    description:
                      'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                    examples: ['+491234567890'],
                  })
                  .exactOptional(),
                reportedSensorData: z
                  .object({
                    accelerationG: z
                      .number()
                      .min(-100)
                      .max(100)
                      .meta({ description: 'A g-force value of acceleration.' })
                      .exactOptional(),
                    batteryIsCharging: z
                      .boolean()
                      .meta({ description: 'True if device battery is charging.' })
                      .exactOptional(),
                    batteryLevel: z
                      .int()
                      .min(0)
                      .max(100)
                      .meta({ description: 'A value of percentage battery level.' })
                      .exactOptional(),
                    deviceIsAttached: z
                      .boolean()
                      .meta({ description: 'True if device is attached to an object.' })
                      .exactOptional(),
                    deviceIsStationary: z
                      .boolean()
                      .meta({ description: "True if device hasn't detected movement." })
                      .exactOptional(),
                    deviceIsTampered: z
                      .boolean()
                      .meta({ description: 'True if device is tampered.' })
                      .exactOptional(),
                    pressureHpa: z
                      .number()
                      .min(300)
                      .max(1500)
                      .meta({ description: 'A value of pressure in hectopascal.' })
                      .exactOptional(),
                    relativeHumidity: z
                      .number()
                      .min(0)
                      .max(100)
                      .meta({ description: 'A value of relative humidity in percent.' })
                      .exactOptional(),
                    temperatureC: z
                      .number()
                      .min(-70)
                      .max(100)
                      .meta({ description: 'A value of temperature in celcius.' })
                      .exactOptional(),
                    tiltDegree: z
                      .number()
                      .meta({ description: 'A value of tilt in degrees.' })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'The last known device sensor data reported by the device.\n',
                  })
                  .exactOptional(),
                stateVersion: z
                  .int()
                  .min(0)
                  .meta({
                    description:
                      'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
              })
              .exactOptional(),
            timestamp: z
              .int()
              .min(2)
              .max(4102448400000)
              .meta({
                description:
                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nSpecifies the time the device telemetry measurements were taken.\n',
              }),
          }),
        ),
        id: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Tracking ID or application specific external ID, needed only if ingesting on behalf of another device.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          payload: z
            .object({})
            .meta({ description: 'A free format JSON object.\nThe maximum size is 1000B.\n' })
            .exactOptional(),
          system: z
            .object({
              detectOutliers: z
                .boolean()
                .meta({ description: 'A boolean value that sets outlier detection on or off' })
                .exactOptional(),
              disableTracking: z
                .object({
                  periods: z
                    .array(
                      z.object({
                        begin: z
                          .int()
                          .min(2)
                          .max(4102448400000)
                          .meta({
                            description:
                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                          })
                          .exactOptional(),
                        end: z
                          .int()
                          .min(2)
                          .max(4102448400000)
                          .meta({
                            description:
                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                          })
                          .exactOptional(),
                      }),
                    )
                    .min(0)
                    .max(1)
                    .meta({
                      description:
                        'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                    })
                    .exactOptional(),
                  position: z
                    .xor([
                      z
                        .literal('all')
                        .meta({
                          description:
                            'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                        }),
                      z
                        .array(
                          z
                            .enum([
                              'bt',
                              'country',
                              'gsm',
                              'wcdma',
                              'tdscdma',
                              'lte',
                              'cdma',
                              'wlan',
                              'gps',
                            ])
                            .meta({
                              description:
                                'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                            }),
                        )
                        .min(1),
                      z
                        .literal('')
                        .meta({
                          description:
                            'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                        }),
                    ])
                    .meta({ description: 'Define position methods to be disabled' })
                    .exactOptional(),
                  sensors: z
                    .xor([
                      z
                        .literal('all')
                        .meta({
                          description:
                            'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                        }),
                      z
                        .array(
                          z
                            .enum([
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
                            ])
                            .meta({
                              description:
                                'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                            }),
                        )
                        .min(1),
                      z
                        .literal('')
                        .meta({
                          description:
                            'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                        }),
                    ])
                    .meta({ description: 'Define sensors to be disabled' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                })
                .exactOptional(),
              lastModifiedGeofenceTimestamp: z
                .int()
                .min(0)
                .max(4102448400000)
                .meta({
                  description:
                    "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                }),
              rate: z
                .object({
                  distanceM: z
                    .number()
                    .min(0)
                    .meta({
                      description:
                        'Send an update if the device has moved farther than the specified distance in meters',
                    })
                    .exactOptional(),
                  sampleMs: z
                    .number()
                    .min(0)
                    .meta({ description: 'The rate at which to sample signals in milliseconds' })
                    .exactOptional(),
                  sendMs: z
                    .number()
                    .min(0)
                    .meta({
                      description: 'The rate at which to send sample results in milliseconds',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'This can be used to specify the rates at which the device performs certain tasks.',
                })
                .exactOptional(),
              sensorAlarmConfig: z
                .object({
                  alertAccelerationGMax: z
                    .number()
                    .meta({ description: 'An upper threshold value for acceleration in g-forces.' })
                    .exactOptional(),
                  alertAccelerationGMin: z
                    .number()
                    .meta({ description: 'A lower threshold value for acceleration in g-forces.' })
                    .exactOptional(),
                  alertBatteryLevelPMax: z
                    .number()
                    .meta({ description: 'An upper threshold value for battery level percentage.' })
                    .exactOptional(),
                  alertBatteryLevelPMin: z
                    .number()
                    .meta({ description: 'A lower threshold value for battery level percentage.' })
                    .exactOptional(),
                  alertPressureHpaMax: z
                    .number()
                    .meta({ description: 'An upper threshold value for pressure in hectopascals.' })
                    .exactOptional(),
                  alertPressureHpaMin: z
                    .number()
                    .meta({ description: 'A lower threshold value for pressure in hectopascals.' })
                    .exactOptional(),
                  alertRelativeHumidityMax: z
                    .number()
                    .meta({
                      description: 'An upper threshold value for relative humidity percentage.',
                    })
                    .exactOptional(),
                  alertRelativeHumidityMin: z
                    .number()
                    .meta({
                      description: 'A lower threshold value for relative humidity percentage.',
                    })
                    .exactOptional(),
                  alertTemperatureCMax: z
                    .number()
                    .meta({
                      description: 'An upper threshold value for temperature in degrees Celsius.',
                    })
                    .exactOptional(),
                  alertTemperatureCMin: z
                    .number()
                    .meta({
                      description: 'A lower threshold value for temperature in degrees Celsius.',
                    })
                    .exactOptional(),
                  alertTiltDegreeMax: z
                    .number()
                    .meta({ description: 'An upper threshold value for tilt in degrees.' })
                    .exactOptional(),
                  alertTiltDegreeMin: z
                    .number()
                    .meta({ description: 'A lower threshold value for tilt in degrees.' })
                    .exactOptional(),
                  isAttachAlertEnabled: z
                    .boolean()
                    .default(false)
                    .meta({ description: 'True if attach sensor alert in device is enabled.' })
                    .exactOptional(),
                  isTamperAlertEnabled: z
                    .boolean()
                    .default(false)
                    .meta({ description: 'True if tamper sensor alert in device is enabled.' })
                    .exactOptional(),
                })
                .meta({ description: 'The device sensors alarm configuration.\n' })
                .exactOptional(),
              sensorLoggingConfigurations: z
                .array(
                  z.strictObject({
                    samplingFrequency: z
                      .number()
                      .min(1)
                      .meta({
                        description:
                          'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                      })
                      .exactOptional(),
                    type: z
                      .enum(['acceleration', 'pressure', 'temperature', 'humidity', 'gnss'])
                      .meta({ description: 'Type of single sensor logging configuration' }),
                  }),
                )
                .min(0)
                .max(5)
                .meta({
                  description: 'An array of objects that holds sensor logging configurations',
                })
                .exactOptional(),
              sensorLoggingEnabled: z
                .boolean()
                .meta({ description: 'Flag that sets sensor logging on or off' })
                .exactOptional(),
              stateVersion: z
                .int()
                .min(0)
                .meta({
                  description:
                    'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                }),
              syncGeofences: z
                .boolean()
                .meta({ description: 'A boolean value that sets efficient geofencing on or off' })
                .exactOptional(),
              wlanConfigurations: z
                .array(
                  z.strictObject({
                    password: z
                      .string()
                      .min(8)
                      .max(63)
                      .meta({
                        description:
                          "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                      })
                      .exactOptional(),
                    securityMode: z
                      .enum(['none', 'wpa2psk'])
                      .meta({ description: 'Selected security mode' }),
                    ssid: z
                      .string()
                      .min(1)
                      .max(32)
                      .meta({
                        description:
                          'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                      }),
                    ssidIsHidden: z
                      .boolean()
                      .meta({ description: 'Flag that informs if SSID is hidden' })
                      .exactOptional(),
                  }),
                )
                .min(0)
                .max(10)
                .meta({ description: 'An array of objects that holds wlan configurations' })
                .exactOptional(),
              wlanConnectivityEnabled: z
                .boolean()
                .meta({ description: 'A boolean value that sets wlan connectivity on or off' })
                .exactOptional(),
            })
            .meta({ description: 'Contains device configuration settings.\n' })
            .exactOptional(),
          timestamp: z
            .int()
            .min(2)
            .max(4102448400000)
            .meta({
              description:
                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
            })
            .exactOptional(),
        })
        .meta({ description: 'The desired shadow of the device.\n' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3Batch: t.procedure
    .input(
      z
        .object({
          appId: z
            .string()
            .meta({
              description:
                "The user's project appId. Used together with an external ID to identify the virtual devices.",
            })
            .exactOptional(),
          data: z.array(
            z.intersection(
              z.object({
                payload: z
                  .object({})
                  .meta({ description: 'A free format JSON object.\nThe maximum size is 1000B.\n' })
                  .exactOptional(),
                position: z
                  .object({
                    accuracy: z
                      .number()
                      .min(0)
                      .meta({
                        description:
                          "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                      }),
                    alt: z
                      .number()
                      .meta({
                        description:
                          'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                      })
                      .exactOptional(),
                    altaccuracy: z
                      .number()
                      .min(0)
                      .meta({
                        description:
                          "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                      })
                      .exactOptional(),
                    confidence: z
                      .int()
                      .min(50)
                      .max(95)
                      .meta({
                        description:
                          'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                      })
                      .exactOptional(),
                    floor: z
                      .object({
                        id: z.string().meta({ description: 'The building id' }),
                        level: z
                          .number()
                          .min(-999)
                          .max(999)
                          .meta({ description: 'The floor in the building in integer format' }),
                        name: z.string().meta({ description: 'The building name' }),
                      })
                      .meta({ description: 'The building where the measurements were taken' })
                      .exactOptional(),
                    heading: z
                      .int()
                      .min(0)
                      .max(359)
                      .meta({
                        description:
                          'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                      })
                      .exactOptional(),
                    lat: z
                      .number()
                      .min(-90)
                      .max(90)
                      .meta({
                        description:
                          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                      }),
                    lng: z
                      .number()
                      .min(-180)
                      .max(180)
                      .meta({
                        description:
                          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                      }),
                    satellitecount: z
                      .int()
                      .min(1)
                      .max(50)
                      .meta({
                        description:
                          "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                      })
                      .exactOptional(),
                    speed: z
                      .int()
                      .min(0)
                      .meta({
                        description:
                          'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                      })
                      .exactOptional(),
                    timestamp: z
                      .int()
                      .min(2)
                      .max(4102448400000)
                      .meta({ description: 'Timestamp of the position' })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({
                        description:
                          "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                      })
                      .exactOptional(),
                    wlancount: z
                      .int()
                      .min(1)
                      .max(254)
                      .meta({
                        description:
                          "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'The device location' })
                  .exactOptional(),
                scan: z
                  .object({
                    bt: z
                      .array(
                        z
                          .object({
                            eddystoneId: z
                              .string()
                              .length(24)
                              .meta({
                                description:
                                  'Full Identifier as Base64 string. A combination of 10-byte Namespace component and a 6-byte Instance component',
                              })
                              .exactOptional(),
                            iBeaconId: z
                              .string()
                              .length(28)
                              .meta({
                                description:
                                  'Full Identifier as Base64 string. A combination of 16-byte UUID + 2-byte major + 2-byte minor',
                              })
                              .exactOptional(),
                            mac: z
                              .string()
                              .regex(
                                /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                              )
                              .meta({
                                description:
                                  'The MAC address of the Bluetooth access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. For privacy reasons positioning based on a single Bluetooth AP is not possible. There must be at least one other matching WLAN or Bluetooth access point. Either MAC, EddystoneId, or iBeaconId is required.',
                              })
                              .exactOptional(),
                            rss: z
                              .int()
                              .min(-128)
                              .max(0)
                              .meta({
                                description: 'Received signal strength (dBm) at the terminal',
                              }),
                            timestamp: z.iso
                              .datetime({ offset: true })
                              .meta({ description: 'Time of the measurement (UTC)' })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Bluetooth measurement. In addition to rss, one of mac, eddystoneId, or iBeaconId is required.',
                          }),
                      )
                      .max(128)
                      .meta({ description: 'Bluetooth access points' })
                      .exactOptional(),
                    cdma: z
                      .array(
                        z
                          .object({
                            baselat: z
                              .number()
                              .min(-90)
                              .max(90)
                              .meta({ description: 'Base station latitude (Optional)' })
                              .exactOptional(),
                            baselng: z
                              .number()
                              .min(-180)
                              .max(180)
                              .meta({ description: 'Base station longitude (Optional)' })
                              .exactOptional(),
                            bsid: z
                              .int()
                              .min(0)
                              .max(65535)
                              .meta({ description: 'Base Station ID, BID' }),
                            channel: z
                              .int()
                              .min(0)
                              .max(2047)
                              .meta({
                                description:
                                  'CDMA channel frequency (Optional, you must specify a value for this item when you specify a value for pnoffset)',
                              })
                              .exactOptional(),
                            nid: z.int().min(0).max(65535).meta({ description: 'Network Id, NID' }),
                            nmr: z
                              .array(
                                z
                                  .object({
                                    bsid: z
                                      .int()
                                      .min(0)
                                      .max(65535)
                                      .meta({ description: 'Base Station ID (Optional)' })
                                      .exactOptional(),
                                    channel: z
                                      .int()
                                      .min(0)
                                      .max(2047)
                                      .meta({ description: 'CDMA channel frequency' }),
                                    frequency: z
                                      .int()
                                      .min(0)
                                      .max(2047)
                                      .meta({ description: "Deprecated. Use 'channel' instead." })
                                      .exactOptional(),
                                    pilotpower: z
                                      .int()
                                      .min(-142)
                                      .max(-49)
                                      .meta({
                                        description:
                                          'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                                      })
                                      .exactOptional(),
                                    pnoffset: z
                                      .int()
                                      .min(0)
                                      .max(511)
                                      .meta({ description: 'Pseudonoise offset' }),
                                  })
                                  .meta({ description: 'CDMA Network measurement' }),
                              )
                              .max(32)
                              .meta({ description: 'CDMA Network measurements (Optional)' })
                              .exactOptional(),
                            pilotpower: z
                              .int()
                              .min(-142)
                              .max(-49)
                              .meta({
                                description:
                                  'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                              })
                              .exactOptional(),
                            pnoffset: z
                              .int()
                              .min(0)
                              .max(511)
                              .meta({
                                description:
                                  'Pseudonoise offset (Optional, you must specify a value for this item when you specify a value for channel)',
                              })
                              .exactOptional(),
                            rz: z
                              .int()
                              .min(0)
                              .max(4095)
                              .meta({ description: 'Registration zone (Optional)' })
                              .exactOptional(),
                            sid: z.int().min(1).max(32767).meta({ description: 'System Id, SID' }),
                            timestamp: z.iso
                              .datetime({ offset: true })
                              .meta({
                                description: 'Time of the cell measurement (UTC) (Optional)',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'CDMA measurement' }),
                      )
                      .max(16)
                      .meta({ description: 'CDMA cells' })
                      .exactOptional(),
                    country: z
                      .object({
                        mcc: z.int().min(200).max(999).meta({ description: 'Mobile Country Code' }),
                      })
                      .meta({
                        description:
                          'Indicates in which country the WLAN APs are located (in case cell data is not present in radio_observations)',
                      })
                      .exactOptional(),
                    gps: z
                      .object({
                        accuracy: z
                          .number()
                          .min(0)
                          .meta({
                            description:
                              "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                          }),
                        alt: z
                          .number()
                          .meta({
                            description:
                              'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                          })
                          .exactOptional(),
                        altaccuracy: z
                          .number()
                          .min(0)
                          .meta({
                            description:
                              "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                          })
                          .exactOptional(),
                        heading: z
                          .int()
                          .min(0)
                          .max(359)
                          .meta({
                            description:
                              'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                          })
                          .exactOptional(),
                        lat: z
                          .number()
                          .min(-90)
                          .max(90)
                          .meta({
                            description:
                              'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                          }),
                        lng: z
                          .number()
                          .min(-180)
                          .max(180)
                          .meta({
                            description:
                              'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                          }),
                        satellitecount: z
                          .int()
                          .min(1)
                          .max(50)
                          .meta({
                            description:
                              "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                          })
                          .exactOptional(),
                        speed: z
                          .int()
                          .min(0)
                          .meta({
                            description:
                              'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                          })
                          .exactOptional(),
                        timestamp: z
                          .int()
                          .min(2)
                          .max(4102448400000)
                          .meta({
                            description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          "Optionally supply this to improve HERE Tracking's positioning service by\ncontributing the scan data along with a GPS position.\n",
                      })
                      .exactOptional(),
                    gsm: z
                      .array(
                        z
                          .object({
                            bcch: z
                              .int()
                              .min(0)
                              .max(1023)
                              .meta({
                                description:
                                  'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel) (Optional, you must specify a value for this item when you specify a value for bsic).',
                              })
                              .exactOptional(),
                            bsic: z
                              .int()
                              .min(0)
                              .max(63)
                              .meta({
                                description:
                                  'Base Station Identity Code (for instance, color code) (Optional, you must specify a value for this item when you specify a value for bcch).',
                              })
                              .exactOptional(),
                            cid: z
                              .int()
                              .min(0)
                              .max(65535)
                              .meta({
                                description:
                                  'Cell Identifier, 16 bits. Mcc+mnc+lac+cid uniquely identifies the GSM cell.',
                              }),
                            lac: z
                              .int()
                              .min(1)
                              .max(65535)
                              .meta({ description: 'Location Area Code' }),
                            mcc: z
                              .int()
                              .min(200)
                              .max(999)
                              .meta({ description: 'Mobile Country Code' }),
                            mnc: z
                              .int()
                              .min(0)
                              .max(999)
                              .meta({ description: 'Mobile Network Code' }),
                            nmr: z
                              .array(
                                z
                                  .object({
                                    bcch: z
                                      .int()
                                      .min(0)
                                      .max(1023)
                                      .meta({
                                        description:
                                          'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel)',
                                      }),
                                    bsic: z
                                      .int()
                                      .min(0)
                                      .max(63)
                                      .meta({
                                        description:
                                          'Base Station Identity Code (for instance, color code)',
                                      }),
                                    cid: z
                                      .int()
                                      .min(0)
                                      .max(65535)
                                      .meta({ description: 'Cell Identifier (Optional)' })
                                      .exactOptional(),
                                    lac: z
                                      .int()
                                      .min(1)
                                      .max(65535)
                                      .meta({ description: 'Location Area Code (Optional)' })
                                      .exactOptional(),
                                    rxlevel: z
                                      .int()
                                      .min(-110)
                                      .max(-25)
                                      .meta({
                                        description:
                                          'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                                      })
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'GSM Network measurement' }),
                              )
                              .max(16)
                              .meta({ description: 'Network measurements (Optional)' })
                              .exactOptional(),
                            rxlevel: z
                              .int()
                              .min(-110)
                              .max(-25)
                              .meta({
                                description:
                                  'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                              })
                              .exactOptional(),
                            ta: z
                              .int()
                              .min(0)
                              .max(63)
                              .meta({
                                description:
                                  'Timing advance (Optional). Expressed in the units of GSM bits equaling to 48/13 μs ~ 1107 meters.',
                              })
                              .exactOptional(),
                            timestamp: z.iso
                              .datetime({ offset: true })
                              .meta({
                                description: 'Time of the cell measurement (UTC) (Optional)',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'GSM measurement' }),
                      )
                      .max(16)
                      .meta({ description: 'GSM cells (GERAN)' })
                      .exactOptional(),
                    lte: z
                      .array(
                        z
                          .object({
                            cid: z
                              .int()
                              .min(0)
                              .max(268435455)
                              .meta({
                                description:
                                  'E-UTRA Cell Identifier, 28 bits (20 bits eNodeB and 8 bits Cell id). Mcc+mnc+cid uniquely identifies the LTE cell, tac is optional.',
                              }),
                            earfcn: z
                              .int()
                              .min(0)
                              .max(65535)
                              .meta({
                                description:
                                  'Evolved Absolute Radio Frequency Channel (Optional, you must specify a value for this item when you specify a value for pci)',
                              })
                              .exactOptional(),
                            mcc: z
                              .int()
                              .min(200)
                              .max(999)
                              .meta({ description: 'Mobile Country Code' }),
                            mnc: z
                              .int()
                              .min(0)
                              .max(999)
                              .meta({ description: 'Mobile Network Code' }),
                            nmr: z
                              .array(
                                z
                                  .object({
                                    cid: z
                                      .int()
                                      .min(0)
                                      .max(268435455)
                                      .meta({ description: 'E-UTRA Cell Identifier (Optional)' })
                                      .exactOptional(),
                                    earfcn: z
                                      .int()
                                      .min(0)
                                      .max(65535)
                                      .meta({
                                        description: 'Evolved Absolute Radio Frequency Channel',
                                      }),
                                    pci: z
                                      .int()
                                      .min(0)
                                      .max(503)
                                      .meta({ description: 'Physical Cell Identity' }),
                                    rsrp: z
                                      .int()
                                      .min(-140)
                                      .max(-44)
                                      .meta({
                                        description:
                                          'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                                      })
                                      .exactOptional(),
                                    rsrq: z
                                      .number()
                                      .min(-19.5)
                                      .max(-3)
                                      .meta({
                                        description:
                                          'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                                      })
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'LTE Network measurement' }),
                              )
                              .max(16)
                              .meta({ description: 'Network measurements (Optional)' })
                              .exactOptional(),
                            pci: z
                              .int()
                              .min(0)
                              .max(503)
                              .meta({
                                description:
                                  'Physical Cell Identity (Optional, you must specify a value for this item when you specify a value for earfcn)',
                              })
                              .exactOptional(),
                            rsrp: z
                              .int()
                              .min(-140)
                              .max(-44)
                              .meta({
                                description:
                                  'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                              })
                              .exactOptional(),
                            rsrq: z
                              .number()
                              .min(-19.5)
                              .max(-3)
                              .meta({
                                description:
                                  'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                              })
                              .exactOptional(),
                            ta: z
                              .int()
                              .min(0)
                              .max(1282)
                              .meta({
                                description:
                                  'Timing Advance (Optional). Expressed in the units of 16*Ts (16 Basic time units) = 16/(15000*2048) seconds ~ 156meters. For reference see TS 36.213 and 36.211.',
                              })
                              .exactOptional(),
                            tac: z
                              .int()
                              .min(0)
                              .max(65535)
                              .meta({ description: 'Tracking Area Code (Optional)' })
                              .exactOptional(),
                            timestamp: z.iso
                              .datetime({ offset: true })
                              .meta({
                                description: 'Time of the cell measurement (UTC) (Optional)',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'LTE measurement' }),
                      )
                      .max(16)
                      .meta({ description: 'LTE cells (E-UTRA, 4G)' })
                      .exactOptional(),
                    tdscdma: z
                      .array(
                        z
                          .object({
                            cellparams: z
                              .int()
                              .min(0)
                              .max(127)
                              .meta({
                                description:
                                  'Cell Parameters ID (CDMA Spreading Code ID) (Optional, you must specify a value for this item when you specify a value for uarfcn).',
                              })
                              .exactOptional(),
                            cid: z
                              .int()
                              .min(0)
                              .max(268435455)
                              .meta({
                                description:
                                  'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the TDSCDMA cell, lac is optional.',
                              }),
                            lac: z
                              .int()
                              .min(1)
                              .max(65535)
                              .meta({ description: 'Location Area Code (Optional)' })
                              .exactOptional(),
                            mcc: z
                              .int()
                              .min(200)
                              .max(999)
                              .meta({ description: 'Mobile Country Code' }),
                            mnc: z
                              .int()
                              .min(0)
                              .max(999)
                              .meta({ description: 'Mobile Network Code' }),
                            nmr: z
                              .array(
                                z
                                  .object({
                                    cellparams: z
                                      .int()
                                      .min(0)
                                      .max(127)
                                      .meta({
                                        description: 'Cell Parameters ID (CDMA Spreading Code ID)',
                                      }),
                                    cid: z
                                      .int()
                                      .min(0)
                                      .max(268435455)
                                      .meta({ description: 'Cell Identifier (uc-id) (Optional)' })
                                      .exactOptional(),
                                    pathloss: z
                                      .int()
                                      .min(46)
                                      .max(158)
                                      .meta({
                                        description:
                                          'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                                      })
                                      .exactOptional(),
                                    rscp: z
                                      .int()
                                      .min(-120)
                                      .max(-25)
                                      .meta({
                                        description:
                                          'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                                      })
                                      .exactOptional(),
                                    uarfcn: z
                                      .int()
                                      .min(0)
                                      .max(16383)
                                      .meta({
                                        description: 'Carrier frequency of a UTRA-TDD Serving Cell',
                                      }),
                                  })
                                  .meta({ description: 'TD-SCDMA Network measurement' }),
                              )
                              .max(256)
                              .meta({
                                description:
                                  'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
                              })
                              .exactOptional(),
                            pathloss: z
                              .int()
                              .min(46)
                              .max(158)
                              .meta({
                                description:
                                  'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                              })
                              .exactOptional(),
                            rscp: z
                              .int()
                              .min(-120)
                              .max(-25)
                              .meta({
                                description:
                                  'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                              })
                              .exactOptional(),
                            ta: z
                              .int()
                              .min(0)
                              .max(1530)
                              .meta({
                                description:
                                  'Timing advance (Optional). Round-Trip distance presented in the units of 4*c/7.68e6 ~156 meters. That is, the scaling factor is 4 times the chip length at chip rate of 7.68 Mchips/s. Note that at chip rates 1.28 Mchips/s and 3.84 Mchips/s you need to scale according to chip length of 7.68 Mchips/s, that is, multiply by 6 or 2 if needed.',
                              })
                              .exactOptional(),
                            timestamp: z.iso
                              .datetime({ offset: true })
                              .meta({
                                description: 'Time of the cell measurement (UTC) (Optional)',
                              })
                              .exactOptional(),
                            uarfcn: z
                              .int()
                              .min(0)
                              .max(16383)
                              .meta({
                                description:
                                  'Carrier frequency of a UTRA-TDD Serving Cell (Optional, you must specify a value for this item when you specify a value for cellparams).',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'TD-SCDMA measurement' }),
                      )
                      .max(16)
                      .meta({ description: 'TD-SCDMA cell (UTRA-TDD, 3G UMTS TDD)' })
                      .exactOptional(),
                    wcdma: z
                      .array(
                        z
                          .object({
                            cid: z
                              .int()
                              .min(0)
                              .max(268435455)
                              .meta({
                                description:
                                  'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the WCDMA cell, lac is optional.',
                              }),
                            lac: z
                              .int()
                              .min(1)
                              .max(65535)
                              .meta({ description: 'Location Area Code (Optional)' })
                              .exactOptional(),
                            mcc: z
                              .int()
                              .min(200)
                              .max(999)
                              .meta({ description: 'Mobile Country Code' }),
                            mnc: z
                              .int()
                              .min(0)
                              .max(999)
                              .meta({ description: 'Mobile Network Code' }),
                            nmr: z
                              .array(
                                z
                                  .object({
                                    cid: z
                                      .int()
                                      .min(0)
                                      .max(268435455)
                                      .meta({
                                        description: 'UTRAN Cell Identifier (uc-id) (Optional)',
                                      })
                                      .exactOptional(),
                                    pathloss: z
                                      .int()
                                      .min(46)
                                      .max(158)
                                      .meta({ description: 'UTRAN path loss (dB) (Optional).' })
                                      .exactOptional(),
                                    psc: z
                                      .int()
                                      .min(0)
                                      .max(511)
                                      .meta({
                                        description:
                                          'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel)',
                                      }),
                                    rscp: z
                                      .int()
                                      .min(-120)
                                      .max(-25)
                                      .meta({
                                        description:
                                          'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                                      })
                                      .exactOptional(),
                                    uarfcndl: z
                                      .int()
                                      .min(0)
                                      .max(16383)
                                      .meta({
                                        description:
                                          'Downlink frequency of a UTRA-FDD Serving Cell',
                                      }),
                                  })
                                  .meta({ description: 'WCDMA Network measurement' }),
                              )
                              .max(256)
                              .meta({
                                description:
                                  'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
                              })
                              .exactOptional(),
                            pathloss: z
                              .int()
                              .min(46)
                              .max(158)
                              .meta({ description: 'UTRAN path loss (dB) (Optional).' })
                              .exactOptional(),
                            psc: z
                              .int()
                              .min(0)
                              .max(511)
                              .meta({
                                description:
                                  'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel) (Optional, you must specify a value for this item when you specify a value for uarfcndl).',
                              })
                              .exactOptional(),
                            rscp: z
                              .int()
                              .min(-120)
                              .max(-25)
                              .meta({
                                description:
                                  'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                              })
                              .exactOptional(),
                            timestamp: z.iso
                              .datetime({ offset: true })
                              .meta({
                                description: 'Time of the cell measurement (UTC) (Optional)',
                              })
                              .exactOptional(),
                            uarfcndl: z
                              .int()
                              .min(0)
                              .max(16383)
                              .meta({
                                description:
                                  'Downlink frequency of a UTRA-FDD Serving Cell (Optional, you must specify a value for this item when you specify a value for psc).',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'WCDMA measurement' }),
                      )
                      .max(16)
                      .meta({ description: 'WCDMA cells (UTRA-FDD, 3G UMTS)' })
                      .exactOptional(),
                    wlan: z
                      .array(
                        z
                          .object({
                            band: z
                              .union([z.literal(2.4), z.literal(3.65), z.literal(5)])
                              .meta({
                                description:
                                  'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                              })
                              .exactOptional(),
                            mac: z
                              .string()
                              .regex(
                                /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                              )
                              .meta({
                                description:
                                  "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                              }),
                            powrx: z
                              .int()
                              .min(-128)
                              .max(0)
                              .meta({
                                description:
                                  'Received signal level (dBm) at the terminal (Optional)',
                              })
                              .exactOptional(),
                            timestamp: z.iso
                              .datetime({ offset: true })
                              .meta({
                                description: 'Time of the wlan measurement (UTC) (Optional)',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'WLAN measurement' }),
                      )
                      .max(128)
                      .meta({ description: 'WLAN access points' })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Radio measurements used for positioning or radio map contribution.\n',
                  })
                  .exactOptional(),
                system: z
                  .object({
                    client: z
                      .object({
                        accelerometerSensorRange: z
                          .array(z.int().min(-1000).max(1000))
                          .max(5)
                          .meta({
                            description:
                              'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                          })
                          .exactOptional(),
                        diagnosticscode: z
                          .number()
                          .meta({ description: 'Device diagnostics code.' })
                          .exactOptional(),
                        diskquota: z
                          .number()
                          .min(0)
                          .meta({ description: 'Available disk quota in kilobytes.' })
                          .exactOptional(),
                        firmware: z
                          .string()
                          .min(1)
                          .max(150)
                          .meta({ description: 'Device firmware version information' })
                          .exactOptional(),
                        hasAccelerometerSensor: z
                          .boolean()
                          .meta({
                            description: 'True if a device has a sensor to measure acceleration.',
                          })
                          .exactOptional(),
                        hasAttachSensor: z
                          .boolean()
                          .meta({
                            description:
                              'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                          })
                          .exactOptional(),
                        hasHumiditySensor: z
                          .boolean()
                          .meta({
                            description: 'True if a device has a sensor to measure humidity.',
                          })
                          .exactOptional(),
                        hasNoBattery: z
                          .boolean()
                          .meta({ description: 'False if a device has a battery.' })
                          .exactOptional(),
                        hasPressureSensor: z
                          .boolean()
                          .meta({
                            description: 'True if a device has a sensor to measure pressure.',
                          })
                          .exactOptional(),
                        hasTamperSensor: z
                          .boolean()
                          .meta({
                            description:
                              'True if a device has a sensor to detect if device is disassembled.',
                          })
                          .exactOptional(),
                        hasTemperatureSensor: z
                          .boolean()
                          .meta({
                            description: 'True if a device has a sensor to measure temperature.',
                          })
                          .exactOptional(),
                        homenetwork: z
                          .array(
                            z
                              .object({
                                mcc: z
                                  .int()
                                  .min(200)
                                  .max(999)
                                  .meta({ description: 'Mobile Country Code' })
                                  .exactOptional(),
                                mnc: z
                                  .int()
                                  .min(0)
                                  .max(999)
                                  .meta({ description: 'Mobile Network Code' })
                                  .exactOptional(),
                                nid: z
                                  .int()
                                  .min(0)
                                  .max(65535)
                                  .meta({ description: 'Network Id, NID' })
                                  .exactOptional(),
                                sid: z
                                  .int()
                                  .min(1)
                                  .max(32767)
                                  .meta({ description: 'System Id, SID' })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                              }),
                          )
                          .max(2)
                          .meta({
                            description:
                              'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                          })
                          .exactOptional(),
                        manufacturer: z
                          .string()
                          .min(2)
                          .max(50)
                          .meta({ description: 'Manufacturer of the device (hardware)' })
                          .exactOptional(),
                        model: z
                          .string()
                          .min(1)
                          .max(50)
                          .meta({ description: 'Model of the device (hardware)' })
                          .exactOptional(),
                        modules: z
                          .array(
                            z
                              .object({
                                firmwareVersion: z
                                  .string()
                                  .min(3)
                                  .max(60)
                                  .meta({ description: 'Installed firmware version' })
                                  .exactOptional(),
                                manufacturer: z
                                  .string()
                                  .min(2)
                                  .max(50)
                                  .meta({ description: 'Manufacturer name' })
                                  .exactOptional(),
                                model: z
                                  .string()
                                  .min(1)
                                  .max(50)
                                  .meta({ description: 'Model or chip name' })
                                  .exactOptional(),
                              })
                              .meta({ description: 'Software information of an updateable chip.' }),
                          )
                          .max(10)
                          .meta({ description: 'Software information of all updateable chips.' })
                          .exactOptional(),
                        name: z
                          .string()
                          .min(3)
                          .max(50)
                          .meta({
                            description: 'Name of the client software accessing the HERE API',
                          })
                          .exactOptional(),
                        platform: z
                          .string()
                          .min(3)
                          .max(50)
                          .meta({
                            description:
                              'Software platform information of the device, for example operating system name and version.',
                          })
                          .exactOptional(),
                        version: z
                          .string()
                          .min(3)
                          .max(60)
                          .meta({
                            description:
                              'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'Information about the client device.\n',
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
                      })
                      .exactOptional(),
                    iccid: z
                      .string()
                      .min(18)
                      .max(22)
                      .meta({ description: 'SIM card integrated circuit card identifier (ICCID)' })
                      .exactOptional(),
                    imsi: z
                      .string()
                      .regex(/^[0-9]{1,15}$/)
                      .meta({
                        description: "The IMSI of the device's SIM card.\n",
                        examples: ['123456789012345'],
                      })
                      .exactOptional(),
                    mode: z
                      .enum(['unknown', 'normal', 'flight', 'transport', 'sleep'])
                      .meta({
                        description:
                          "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                      })
                      .exactOptional(),
                    phoneNumber: z
                      .string()
                      .regex(/^\+[1-9]\d{1,14}$/)
                      .meta({
                        description:
                          'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                        examples: ['+491234567890'],
                      })
                      .exactOptional(),
                    reportedSensorData: z
                      .object({
                        accelerationG: z
                          .number()
                          .min(-100)
                          .max(100)
                          .meta({ description: 'A g-force value of acceleration.' })
                          .exactOptional(),
                        batteryIsCharging: z
                          .boolean()
                          .meta({ description: 'True if device battery is charging.' })
                          .exactOptional(),
                        batteryLevel: z
                          .int()
                          .min(0)
                          .max(100)
                          .meta({ description: 'A value of percentage battery level.' })
                          .exactOptional(),
                        deviceIsAttached: z
                          .boolean()
                          .meta({ description: 'True if device is attached to an object.' })
                          .exactOptional(),
                        deviceIsStationary: z
                          .boolean()
                          .meta({ description: "True if device hasn't detected movement." })
                          .exactOptional(),
                        deviceIsTampered: z
                          .boolean()
                          .meta({ description: 'True if device is tampered.' })
                          .exactOptional(),
                        pressureHpa: z
                          .number()
                          .min(300)
                          .max(1500)
                          .meta({ description: 'A value of pressure in hectopascal.' })
                          .exactOptional(),
                        relativeHumidity: z
                          .number()
                          .min(0)
                          .max(100)
                          .meta({ description: 'A value of relative humidity in percent.' })
                          .exactOptional(),
                        temperatureC: z
                          .number()
                          .min(-70)
                          .max(100)
                          .meta({ description: 'A value of temperature in celcius.' })
                          .exactOptional(),
                        tiltDegree: z
                          .number()
                          .meta({ description: 'A value of tilt in degrees.' })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'The last known device sensor data reported by the device.\n',
                      })
                      .exactOptional(),
                    stateVersion: z
                      .int()
                      .min(0)
                      .meta({
                        description:
                          'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                  })
                  .exactOptional(),
                timestamp: z
                  .int()
                  .min(2)
                  .max(4102448400000)
                  .meta({
                    description:
                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nSpecifies the time the device telemetry measurements were taken.\n',
                  }),
              }),
              z.object({
                id: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({ description: 'Tracking ID or application specific external ID.' })
                  .exactOptional(),
              }),
            ),
          ),
        })
        .meta({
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Health: t.procedure
    .output(
      z
        .object({ message: z.string().meta({ description: 'Health status' }).exactOptional() })
        .meta({ examples: [{ message: 'healthy' }] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Version: t.procedure
    .output(
      z
        .any()
        .meta({
          description:
            'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
