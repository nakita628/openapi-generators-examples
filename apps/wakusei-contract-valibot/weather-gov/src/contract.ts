import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ATSUIdentifierSchema,
  AlertCertaintySchema,
  AlertIdSchema,
  AlertSeveritySchema,
  AlertUrgencySchema,
  AreaCodeSchema,
  DateSchema,
  GridpointForecastUnitsSchema,
  ISO8601DurationSchema,
  ISO8601IntervalSchema,
  MarineRegionCodeSchema,
  NWSCenterWeatherServiceUnitIdSchema,
  NWSForecastOfficeIdSchema,
  NWSOfficeIdSchema,
  NWSZoneIDSchema,
  NWSZoneTypeSchema,
  PointStringSchema,
  RegionCodeSchema,
  SigmetSequenceNumberSchema,
  TimeSchema,
} from './components'

export const contract = {
  getAlerts: oc
    .route({
      method: 'GET',
      path: '/alerts',
      description: 'Returns all alerts',
      successDescription: 'A collection of alerts.',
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
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['actual', 'exercise', 'system', 'test', 'draft'])),
          ),
        ),
        message_type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['alert', 'update', 'cancel'])),
          ),
        ),
        event: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9 ]+$/))),
          ),
        ),
        code: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/^\w{3}$/))),
          ),
        ),
        area: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AreaCodeSchema),
          ),
        ),
        point: v.optional(PointStringSchema),
        region: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(MarineRegionCodeSchema),
          ),
        ),
        region_type: v.optional(v.picklist(['land', 'marine'])),
        zone: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(NWSZoneIDSchema),
          ),
        ),
        urgency: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AlertUrgencySchema),
          ),
        ),
        severity: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AlertSeveritySchema),
          ),
        ),
        certainty: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AlertCertaintySchema),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '500',
            ),
            v.metadata({ default: 500 }),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    ),
  getAlertsActive: oc
    .route({
      method: 'GET',
      path: '/alerts/active',
      description: 'Returns all currently active alerts',
      successDescription: 'A collection of active alerts.',
    })
    .input(
      v.object({
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['actual', 'exercise', 'system', 'test', 'draft'])),
          ),
        ),
        message_type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['alert', 'update', 'cancel'])),
          ),
        ),
        event: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9 ]+$/))),
          ),
        ),
        code: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/^\w{3}$/))),
          ),
        ),
        area: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AreaCodeSchema),
          ),
        ),
        point: v.optional(PointStringSchema),
        region: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(MarineRegionCodeSchema),
          ),
        ),
        region_type: v.optional(v.picklist(['land', 'marine'])),
        zone: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(NWSZoneIDSchema),
          ),
        ),
        urgency: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AlertUrgencySchema),
          ),
        ),
        severity: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AlertSeveritySchema),
          ),
        ),
        certainty: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AlertCertaintySchema),
          ),
        ),
      }),
    ),
  getAlertsActiveCount: oc.route({
    method: 'GET',
    path: '/alerts/active/count',
    description: 'Returns info on the number of active alerts',
    successDescription:
      'A data structure showing the counts of active alerts broken down by various categories',
  }),
  getAlertsActiveZoneZoneId: oc
    .route({
      method: 'GET',
      path: '/alerts/active/zone/{zoneId}',
      description: 'Returns active alerts for the given NWS public zone or county',
      successDescription: 'A collection of active alerts.',
    })
    .input(v.object({ zoneId: NWSZoneIDSchema })),
  getAlertsActiveAreaArea: oc
    .route({
      method: 'GET',
      path: '/alerts/active/area/{area}',
      description: 'Returns active alerts for the given area (state or marine area)',
      successDescription: 'A collection of active alerts.',
    })
    .input(v.object({ area: AreaCodeSchema })),
  getAlertsActiveRegionRegion: oc
    .route({
      method: 'GET',
      path: '/alerts/active/region/{region}',
      description: 'Returns active alerts for the given marine region',
      successDescription: 'A collection of active alerts.',
    })
    .input(v.object({ region: MarineRegionCodeSchema })),
  getAlertsTypes: oc.route({
    method: 'GET',
    path: '/alerts/types',
    description: 'Returns a list of alert types',
    successDescription: 'A list of recognized event types',
  }),
  getAlertsId: oc
    .route({
      method: 'GET',
      path: '/alerts/{id}',
      description: 'Returns a specific alert',
      successDescription: 'An alert record',
    })
    .input(v.object({ id: AlertIdSchema })),
  getAviationCwsusCwsuId: oc
    .route({
      method: 'GET',
      path: '/aviation/cwsus/{cwsuId}',
      description: 'Returns metadata about a Center Weather Service Unit',
      successDescription: 'success',
    })
    .input(v.object({ cwsuId: NWSCenterWeatherServiceUnitIdSchema })),
  getAviationCwsusCwsuIdCwas: oc
    .route({
      method: 'GET',
      path: '/aviation/cwsus/{cwsuId}/cwas',
      description: 'Returns a list of Center Weather Advisories from a CWSU',
      successDescription: 'success',
    })
    .input(v.object({ cwsuId: NWSCenterWeatherServiceUnitIdSchema })),
  getAviationCwsusCwsuIdCwasDateSequence: oc
    .route({
      method: 'GET',
      path: '/aviation/cwsus/{cwsuId}/cwas/{date}/{sequence}',
      description: 'Returns a list of Center Weather Advisories from a CWSU',
      successDescription: 'success',
    })
    .input(
      v.object({
        cwsuId: NWSCenterWeatherServiceUnitIdSchema,
        date: DateSchema,
        sequence: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(100),
        ),
      }),
    ),
  getAviationSigmets: oc
    .route({
      method: 'GET',
      path: '/aviation/sigmets',
      description: 'Returns a list of SIGMET/AIRMETs',
      successDescription: 'success',
    })
    .input(
      v.object({
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        date: v.optional(DateSchema),
        atsu: v.optional(ATSUIdentifierSchema),
        sequence: v.optional(SigmetSequenceNumberSchema),
      }),
    ),
  getAviationSigmetsAtsu: oc
    .route({
      method: 'GET',
      path: '/aviation/sigmets/{atsu}',
      description: 'Returns a list of SIGMET/AIRMETs for the specified ATSU',
      successDescription: 'success',
    })
    .input(v.object({ atsu: ATSUIdentifierSchema })),
  getAviationSigmetsAtsuDate: oc
    .route({
      method: 'GET',
      path: '/aviation/sigmets/{atsu}/{date}',
      description: 'Returns a list of SIGMET/AIRMETs for the specified ATSU for the specified date',
      successDescription: 'success',
    })
    .input(v.object({ atsu: ATSUIdentifierSchema, date: DateSchema })),
  getAviationSigmetsAtsuDateTime: oc
    .route({
      method: 'GET',
      path: '/aviation/sigmets/{atsu}/{date}/{time}',
      description: 'Returns a specific SIGMET/AIRMET',
      successDescription: 'success',
    })
    .input(v.object({ atsu: ATSUIdentifierSchema, date: DateSchema, time: TimeSchema })),
  getGlossary: oc.route({
    method: 'GET',
    path: '/glossary',
    description: 'Returns glossary terms',
    successDescription: 'A set of glossary terms',
  }),
  getGridpointsWfoXY: oc
    .route({
      method: 'GET',
      path: '/gridpoints/{wfo}/{x},{y}',
      description: 'Returns raw numerical forecast data for a 2.5km grid area',
      successDescription: 'Gridpoint forecast data',
    })
    .input(
      v.object({
        wfo: NWSForecastOfficeIdSchema,
        x: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        y: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      }),
    ),
  getGridpointsWfoXYForecast: oc
    .route({
      method: 'GET',
      path: '/gridpoints/{wfo}/{x},{y}/forecast',
      description: 'Returns a textual forecast for a 2.5km grid area',
      successDescription: 'A forecast for a gridpoint.',
    })
    .input(
      v.object({
        wfo: NWSForecastOfficeIdSchema,
        x: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        y: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        units: v.optional(GridpointForecastUnitsSchema),
      }),
    ),
  getGridpointsWfoXYForecastHourly: oc
    .route({
      method: 'GET',
      path: '/gridpoints/{wfo}/{x},{y}/forecast/hourly',
      description: 'Returns a textual hourly forecast for a 2.5km grid area',
      successDescription: 'A forecast for a gridpoint.',
    })
    .input(
      v.object({
        wfo: NWSForecastOfficeIdSchema,
        x: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        y: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        units: v.optional(GridpointForecastUnitsSchema),
      }),
    ),
  getGridpointsWfoXYStations: oc
    .route({
      method: 'GET',
      path: '/gridpoints/{wfo}/{x},{y}/stations',
      description: 'Returns a list of observation stations usable for a given 2.5km grid area',
      successDescription: 'A collection of observation stations.',
    })
    .input(
      v.object({
        wfo: NWSForecastOfficeIdSchema,
        x: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        y: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '500',
            ),
            v.metadata({ default: 500 }),
          ),
        ),
      }),
    ),
  getIconsSetTimeOfDayFirst: oc
    .route({
      method: 'GET',
      path: '/icons/{set}/{timeOfDay}/{first}',
      description: 'Returns a forecast icon. Icon services in API are deprecated.',
      deprecated: true,
      successDescription: 'success',
    })
    .input(
      v.object({
        set: v.string(),
        timeOfDay: v.string(),
        first: v.string(),
        size: v.optional(
          v.union([
            v.picklist(['small', 'medium', 'large']),
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 10, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(10),
              v.maxValue(500),
            ),
          ]),
        ),
        fontsize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2, maximum: 24 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2),
            v.maxValue(24),
          ),
        ),
      }),
    ),
  getIconsSetTimeOfDayFirstSecond: oc
    .route({
      method: 'GET',
      path: '/icons/{set}/{timeOfDay}/{first}/{second}',
      description: 'Returns a forecast icon. Icon services in API are deprecated.',
      deprecated: true,
      successDescription: 'success',
    })
    .input(
      v.object({
        set: v.string(),
        timeOfDay: v.string(),
        first: v.string(),
        second: v.string(),
        size: v.optional(
          v.union([
            v.picklist(['small', 'medium', 'large']),
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 10, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(10),
              v.maxValue(500),
            ),
          ]),
        ),
        fontsize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2, maximum: 24 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2),
            v.maxValue(24),
          ),
        ),
      }),
    ),
  getIcons: oc.route({
    method: 'GET',
    path: '/icons',
    description:
      'Returns a list of icon codes and textual descriptions. Icon services in API are deprecated.',
    deprecated: true,
    successDescription: 'success',
  }),
  getThumbnailsSatelliteArea: oc
    .route({
      method: 'GET',
      path: '/thumbnails/satellite/{area}',
      description:
        'Returns a thumbnail image for a satellite region. Image services in API are deprecated.',
      deprecated: true,
      successDescription: 'An image file',
    })
    .input(v.object({ area: v.picklist(['a', 'e', 'g', 'h', 'p', 's', 'w']) })),
  getStationsStationIdObservations: oc
    .route({
      method: 'GET',
      path: '/stations/{stationId}/observations',
      description: 'Returns a list of observations for a given station',
      successDescription: 'A collection of observation records.',
    })
    .input(
      v.object({
        stationId: v.string(),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
        ),
      }),
    ),
  getStationsStationIdObservationsLatest: oc
    .route({
      method: 'GET',
      path: '/stations/{stationId}/observations/latest',
      description: 'Returns the latest observation for a station',
      successDescription: 'An observation record.',
    })
    .input(
      v.object({
        stationId: v.string(),
        require_qc: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  getStationsStationIdObservationsTime: oc
    .route({
      method: 'GET',
      path: '/stations/{stationId}/observations/{time}',
      description: 'Returns a single observation.',
      successDescription: 'An observation record.',
    })
    .input(
      v.object({
        stationId: v.string(),
        time: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  getStationsStationIdTafs: oc
    .route({
      method: 'GET',
      path: '/stations/{stationId}/tafs',
      description: 'Returns Terminal Aerodrome Forecasts for the specified airport station.',
      successDescription: 'success',
    })
    .input(v.object({ stationId: v.string() })),
  getStationsStationIdTafsDateTime: oc
    .route({
      method: 'GET',
      path: '/stations/{stationId}/tafs/{date}/{time}',
      description: 'Returns a single Terminal Aerodrome Forecast.',
      successDescription: 'success',
    })
    .input(v.object({ stationId: v.string(), date: DateSchema, time: TimeSchema })),
  getStations: oc
    .route({
      method: 'GET',
      path: '/stations',
      description: 'Returns a list of observation stations.',
      successDescription: 'A collection of observation stations.',
    })
    .input(
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AreaCodeSchema),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '500',
            ),
            v.metadata({ default: 500 }),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    ),
  getStationsStationId: oc
    .route({
      method: 'GET',
      path: '/stations/{stationId}',
      description: 'Returns metadata about a given observation station',
      successDescription: 'success',
    })
    .input(v.object({ stationId: v.string() })),
  getOfficesOfficeId: oc
    .route({
      method: 'GET',
      path: '/offices/{officeId}',
      description: 'Returns metadata about a NWS forecast office',
      successDescription: 'success',
    })
    .input(v.object({ officeId: NWSOfficeIdSchema })),
  getOfficesOfficeIdBriefing: oc
    .route({
      method: 'GET',
      path: '/offices/{officeId}/briefing',
      description: 'Returns active briefing for an NWS office',
      successDescription: 'success',
    })
    .input(v.object({ officeId: NWSOfficeIdSchema })),
  getOfficesOfficeIdBriefingDownloadLatest: oc
    .route({
      method: 'GET',
      path: '/offices/{officeId}/briefing/download/latest',
      description: 'Returns the latest briefing for an office',
    })
    .input(v.object({ officeId: NWSOfficeIdSchema })),
  getOfficesOfficeIdBriefingDownloadBriefingId: oc
    .route({
      method: 'GET',
      path: '/offices/{officeId}/briefing/download/{briefingId}',
      description: 'Returns a briefing for an office',
      successDescription: 'success',
    })
    .input(v.object({ officeId: NWSOfficeIdSchema, briefingId: v.string() })),
  getOfficesOfficeIdHeadlinesHeadlineId: oc
    .route({
      method: 'GET',
      path: '/offices/{officeId}/headlines/{headlineId}',
      description: 'Returns a specific news headline for a given NWS office',
      successDescription: 'success',
    })
    .input(v.object({ officeId: NWSOfficeIdSchema, headlineId: v.string() })),
  getOfficesOfficeIdHeadlines: oc
    .route({
      method: 'GET',
      path: '/offices/{officeId}/headlines',
      description: 'Returns a list of news headlines for a given NWS office',
      successDescription: 'success',
    })
    .input(v.object({ officeId: NWSOfficeIdSchema })),
  getOfficesOfficeIdWeatherstories: oc
    .route({
      method: 'GET',
      path: '/offices/{officeId}/weatherstories',
      description: 'Returns active weather stories for an NWS office',
      successDescription: 'success',
    })
    .input(v.object({ officeId: NWSOfficeIdSchema })),
  getOfficesOfficeIdWeatherstoriesDownloadImageId: oc
    .route({
      method: 'GET',
      path: '/offices/{officeId}/weatherstories/download/{imageId}',
      description: 'Returns the image for a weather story',
      successDescription: 'success',
    })
    .input(v.object({ officeId: NWSOfficeIdSchema, imageId: v.string() })),
  getPointsLatitudeLongitude: oc
    .route({
      method: 'GET',
      path: '/points/{latitude},{longitude}',
      description: 'Returns metadata about a given latitude/longitude point',
      successDescription: 'success',
    })
    .input(
      v.object({
        latitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -90, maximum: 90, multipleOf: 0.0001 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-90),
          v.maxValue(90),
          v.multipleOf(0.0001),
        ),
        longitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -180, maximum: 180, multipleOf: 0.0001 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-180),
          v.maxValue(180),
          v.multipleOf(0.0001),
        ),
      }),
    ),
  getPointsLatitudeLongitudeRadio: oc
    .route({
      method: 'GET',
      path: '/points/{latitude},{longitude}/radio',
      description: 'Returns NOAA Weather Radio broadcast script for a latitude/longitude point',
      successDescription: 'success',
    })
    .input(
      v.object({
        latitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -90, maximum: 90, multipleOf: 0.0001 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-90),
          v.maxValue(90),
          v.multipleOf(0.0001),
        ),
        longitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -180, maximum: 180, multipleOf: 0.0001 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-180),
          v.maxValue(180),
          v.multipleOf(0.0001),
        ),
      }),
    ),
  getPointsLatitudeLongitudeStations: oc
    .route({
      method: 'GET',
      path: '/points/{latitude},{longitude}/stations',
      description: 'Returns a list of observation stations for a given point',
      deprecated: true,
    })
    .input(
      v.object({
        latitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -90, maximum: 90, multipleOf: 0.0001 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-90),
          v.maxValue(90),
          v.multipleOf(0.0001),
        ),
        longitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -180, maximum: 180, multipleOf: 0.0001 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-180),
          v.maxValue(180),
          v.multipleOf(0.0001),
        ),
      }),
    ),
  getRadarServers: oc
    .route({
      method: 'GET',
      path: '/radar/servers',
      description: 'Returns a list of radar servers',
      successDescription: 'success',
    })
    .input(v.object({ reportingHost: v.optional(v.string()) })),
  getRadarServersId: oc
    .route({
      method: 'GET',
      path: '/radar/servers/{id}',
      description: 'Returns metadata about a given radar server',
      successDescription: 'success',
    })
    .input(v.object({ id: v.string(), reportingHost: v.optional(v.string()) })),
  getRadarSpgds: oc
    .route({
      method: 'GET',
      path: '/radar/spgds',
      description: 'Returns a list of radar spgds',
      successDescription: 'success',
    })
    .input(v.object({ published: v.optional(ISO8601IntervalSchema) })),
  getRadarStations: oc
    .route({
      method: 'GET',
      path: '/radar/stations',
      description: 'Returns a list of radar stations',
      successDescription: 'success',
    })
    .input(
      v.object({
        stationType: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-]+$/))),
          ),
        ),
        reportingHost: v.optional(v.string()),
        host: v.optional(v.string()),
      }),
    ),
  getRadarStationsStationId: oc
    .route({
      method: 'GET',
      path: '/radar/stations/{stationId}',
      description: 'Returns metadata about a given radar station',
      successDescription: 'success',
    })
    .input(
      v.object({
        stationId: v.string(),
        reportingHost: v.optional(v.string()),
        host: v.optional(v.string()),
      }),
    ),
  getRadarStationsStationIdAlarms: oc
    .route({
      method: 'GET',
      path: '/radar/stations/{stationId}/alarms',
      description: 'Returns metadata about a given radar station alarms',
      successDescription: 'success',
    })
    .input(v.object({ stationId: v.string() })),
  getRadarQueuesHost: oc
    .route({
      method: 'GET',
      path: '/radar/queues/{host}',
      description: 'Returns metadata about a given radar queue',
      successDescription: 'success',
    })
    .input(
      v.object({
        host: v.picklist(['rds', 'tds']),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50000),
          ),
        ),
        arrived: v.optional(ISO8601IntervalSchema),
        created: v.optional(ISO8601IntervalSchema),
        published: v.optional(ISO8601IntervalSchema),
        station: v.optional(v.string()),
        type: v.optional(v.string()),
        feed: v.optional(v.string()),
        resolution: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
      }),
    ),
  getRadarProfilersStationId: oc
    .route({
      method: 'GET',
      path: '/radar/profilers/{stationId}',
      description: 'Returns metadata about a given radar wind profiler',
      successDescription: 'success',
    })
    .input(
      v.object({
        stationId: v.string(),
        time: v.optional(ISO8601IntervalSchema),
        interval: v.optional(ISO8601DurationSchema),
      }),
    ),
  getRadio: oc
    .route({
      method: 'GET',
      path: '/radio',
      description: 'Returns a collection of transmitters',
      successDescription: 'success',
    })
    .input(v.object({ cursor: v.optional(v.string()) })),
  getRadioCallSign: oc
    .route({
      method: 'GET',
      path: '/radio/{callSign}',
      description: 'Returns a single transmitter',
      successDescription: 'success',
    })
    .input(v.object({ callSign: v.string() })),
  getRadioCallSignBroadcast: oc
    .route({
      method: 'GET',
      path: '/radio/{callSign}/broadcast',
      description: 'Returns NOAA Weather Radio broadcast script for a transmitter',
      successDescription: 'success',
    })
    .input(v.object({ callSign: v.string() })),
  getProducts: oc
    .route({
      method: 'GET',
      path: '/products',
      description: 'Returns a list of text products',
      successDescription: 'success',
    })
    .input(
      v.object({
        location: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        office: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/^[A-Z]{4}$/))),
          ),
        ),
        wmoid: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/^[A-Z]{4}\d{2}$/))),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/^\w{3}$/))),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
        ),
      }),
    ),
  getProductsLocations: oc.route({
    method: 'GET',
    path: '/products/locations',
    description: 'Returns a list of valid text product issuance locations',
    successDescription: 'success',
  }),
  getProductsTypes: oc.route({
    method: 'GET',
    path: '/products/types',
    description: 'Returns a list of valid text product types and codes',
    successDescription: 'success',
  }),
  getProductsProductId: oc
    .route({
      method: 'GET',
      path: '/products/{productId}',
      description: 'Returns a specific text product',
      successDescription: 'success',
    })
    .input(v.object({ productId: v.string() })),
  getProductsTypesTypeId: oc
    .route({
      method: 'GET',
      path: '/products/types/{typeId}',
      description: 'Returns a list of text products of a given type',
      successDescription: 'success',
    })
    .input(v.object({ typeId: v.string() })),
  getProductsTypesTypeIdLocations: oc
    .route({
      method: 'GET',
      path: '/products/types/{typeId}/locations',
      description:
        'Returns a list of valid text product issuance locations for a given product type',
      successDescription: 'success',
    })
    .input(v.object({ typeId: v.string() })),
  getProductsLocationsLocationIdTypes: oc
    .route({
      method: 'GET',
      path: '/products/locations/{locationId}/types',
      description: 'Returns a list of valid text product types for a given issuance location',
      successDescription: 'success',
    })
    .input(v.object({ locationId: v.string() })),
  getProductsTypesTypeIdLocationsLocationId: oc
    .route({
      method: 'GET',
      path: '/products/types/{typeId}/locations/{locationId}',
      description: 'Returns a list of text products of a given type for a given issuance location',
      successDescription: 'success',
    })
    .input(v.object({ typeId: v.string(), locationId: v.string() })),
  getProductsTypesTypeIdLocationsLocationIdLatest: oc
    .route({
      method: 'GET',
      path: '/products/types/{typeId}/locations/{locationId}/latest',
      description:
        'Returns latest text products of a given type for a given issuance location with product text',
      successDescription: 'success',
    })
    .input(v.object({ typeId: v.string(), locationId: v.string() })),
  getZones: oc
    .route({
      method: 'GET',
      path: '/zones',
      description: 'Returns a list of zones',
      successDescription: 'success',
    })
    .input(
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(NWSZoneIDSchema),
          ),
        ),
        area: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AreaCodeSchema),
          ),
        ),
        region: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(RegionCodeSchema),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(NWSZoneTypeSchema),
          ),
        ),
        point: v.optional(PointStringSchema),
        include_geometry: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        effective: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
  getZonesType: oc
    .route({
      method: 'GET',
      path: '/zones/{type}',
      description: 'Returns a list of zones of a given type',
      successDescription: 'success',
    })
    .input(
      v.object({
        type: NWSZoneTypeSchema,
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(NWSZoneIDSchema),
          ),
        ),
        area: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AreaCodeSchema),
          ),
        ),
        region: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(RegionCodeSchema),
          ),
        ),
        point: v.optional(PointStringSchema),
        include_geometry: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        effective: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
  getZonesTypeZoneId: oc
    .route({
      method: 'GET',
      path: '/zones/{type}/{zoneId}',
      description: 'Returns metadata about a given zone',
      successDescription: 'success',
    })
    .input(
      v.object({
        type: NWSZoneTypeSchema,
        zoneId: NWSZoneIDSchema,
        effective: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
  getZonesTypeZoneIdForecast: oc
    .route({
      method: 'GET',
      path: '/zones/{type}/{zoneId}/forecast',
      description: 'Returns the current zone forecast for a given zone',
      successDescription: 'success',
    })
    .input(v.object({ type: v.string(), zoneId: NWSZoneIDSchema })),
  getZonesTypeZoneIdRadio: oc
    .route({
      method: 'GET',
      path: '/zones/{type}/{zoneId}/radio',
      description: 'Returns transmitter object for a given zone',
      successDescription: 'success',
    })
    .input(v.object({ type: v.literal('county'), zoneId: NWSZoneIDSchema })),
  getZonesForecastZoneIdObservations: oc
    .route({
      method: 'GET',
      path: '/zones/forecast/{zoneId}/observations',
      description: 'Returns a list of observations for a given zone',
      successDescription: 'success',
    })
    .input(
      v.object({
        zoneId: NWSZoneIDSchema,
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
        ),
      }),
    ),
  getZonesForecastZoneIdStations: oc
    .route({
      method: 'GET',
      path: '/zones/forecast/{zoneId}/stations',
      description: 'Returns a list of observation stations for a given zone',
      successDescription: 'A collection of observation stations.',
    })
    .input(
      v.object({
        zoneId: NWSZoneIDSchema,
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '500',
            ),
            v.metadata({ default: 500 }),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    ),
}
