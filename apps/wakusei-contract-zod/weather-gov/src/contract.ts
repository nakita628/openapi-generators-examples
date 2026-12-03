import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        active: z.stringbool().exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        status: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['actual', 'exercise', 'system', 'test', 'draft'])),
            ),
          )
          .exactOptional(),
        message_type: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['alert', 'update', 'cancel'])),
            ),
          )
          .exactOptional(),
        event: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().regex(/^[A-Za-z0-9 ]+$/)),
            ),
          )
          .exactOptional(),
        code: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().regex(/^\w{3}$/)),
            ),
          )
          .exactOptional(),
        area: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AreaCodeSchema),
            ),
          )
          .exactOptional(),
        point: PointStringSchema.exactOptional(),
        region: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(MarineRegionCodeSchema),
            ),
          )
          .exactOptional(),
        region_type: z.enum(['land', 'marine']).exactOptional(),
        zone: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(NWSZoneIDSchema),
            ),
          )
          .exactOptional(),
        urgency: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AlertUrgencySchema),
            ),
          )
          .exactOptional(),
        severity: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AlertSeveritySchema),
            ),
          )
          .exactOptional(),
        certainty: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AlertCertaintySchema),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(500)
          .exactOptional(),
        cursor: z.string().exactOptional(),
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
      z.object({
        status: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['actual', 'exercise', 'system', 'test', 'draft'])),
            ),
          )
          .exactOptional(),
        message_type: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['alert', 'update', 'cancel'])),
            ),
          )
          .exactOptional(),
        event: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().regex(/^[A-Za-z0-9 ]+$/)),
            ),
          )
          .exactOptional(),
        code: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().regex(/^\w{3}$/)),
            ),
          )
          .exactOptional(),
        area: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AreaCodeSchema),
            ),
          )
          .exactOptional(),
        point: PointStringSchema.exactOptional(),
        region: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(MarineRegionCodeSchema),
            ),
          )
          .exactOptional(),
        region_type: z.enum(['land', 'marine']).exactOptional(),
        zone: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(NWSZoneIDSchema),
            ),
          )
          .exactOptional(),
        urgency: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AlertUrgencySchema),
            ),
          )
          .exactOptional(),
        severity: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AlertSeveritySchema),
            ),
          )
          .exactOptional(),
        certainty: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AlertCertaintySchema),
            ),
          )
          .exactOptional(),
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
    .input(z.object({ zoneId: NWSZoneIDSchema })),
  getAlertsActiveAreaArea: oc
    .route({
      method: 'GET',
      path: '/alerts/active/area/{area}',
      description: 'Returns active alerts for the given area (state or marine area)',
      successDescription: 'A collection of active alerts.',
    })
    .input(z.object({ area: AreaCodeSchema })),
  getAlertsActiveRegionRegion: oc
    .route({
      method: 'GET',
      path: '/alerts/active/region/{region}',
      description: 'Returns active alerts for the given marine region',
      successDescription: 'A collection of active alerts.',
    })
    .input(z.object({ region: MarineRegionCodeSchema })),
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
    .input(z.object({ id: AlertIdSchema })),
  getAviationCwsusCwsuId: oc
    .route({
      method: 'GET',
      path: '/aviation/cwsus/{cwsuId}',
      description: 'Returns metadata about a Center Weather Service Unit',
      successDescription: 'success',
    })
    .input(z.object({ cwsuId: NWSCenterWeatherServiceUnitIdSchema })),
  getAviationCwsusCwsuIdCwas: oc
    .route({
      method: 'GET',
      path: '/aviation/cwsus/{cwsuId}/cwas',
      description: 'Returns a list of Center Weather Advisories from a CWSU',
      successDescription: 'success',
    })
    .input(z.object({ cwsuId: NWSCenterWeatherServiceUnitIdSchema })),
  getAviationCwsusCwsuIdCwasDateSequence: oc
    .route({
      method: 'GET',
      path: '/aviation/cwsus/{cwsuId}/cwas/{date}/{sequence}',
      description: 'Returns a list of Center Weather Advisories from a CWSU',
      successDescription: 'success',
    })
    .input(
      z.object({
        cwsuId: NWSCenterWeatherServiceUnitIdSchema,
        date: DateSchema,
        sequence: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(100),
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
      z.object({
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        date: DateSchema.exactOptional(),
        atsu: ATSUIdentifierSchema.exactOptional(),
        sequence: SigmetSequenceNumberSchema.exactOptional(),
      }),
    ),
  getAviationSigmetsAtsu: oc
    .route({
      method: 'GET',
      path: '/aviation/sigmets/{atsu}',
      description: 'Returns a list of SIGMET/AIRMETs for the specified ATSU',
      successDescription: 'success',
    })
    .input(z.object({ atsu: ATSUIdentifierSchema })),
  getAviationSigmetsAtsuDate: oc
    .route({
      method: 'GET',
      path: '/aviation/sigmets/{atsu}/{date}',
      description: 'Returns a list of SIGMET/AIRMETs for the specified ATSU for the specified date',
      successDescription: 'success',
    })
    .input(z.object({ atsu: ATSUIdentifierSchema, date: DateSchema })),
  getAviationSigmetsAtsuDateTime: oc
    .route({
      method: 'GET',
      path: '/aviation/sigmets/{atsu}/{date}/{time}',
      description: 'Returns a specific SIGMET/AIRMET',
      successDescription: 'success',
    })
    .input(z.object({ atsu: ATSUIdentifierSchema, date: DateSchema, time: TimeSchema })),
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
      z.object({
        wfo: NWSForecastOfficeIdSchema,
        x: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
        y: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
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
      z.object({
        wfo: NWSForecastOfficeIdSchema,
        x: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
        y: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
        units: GridpointForecastUnitsSchema.exactOptional(),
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
      z.object({
        wfo: NWSForecastOfficeIdSchema,
        x: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
        y: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
        units: GridpointForecastUnitsSchema.exactOptional(),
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
      z.object({
        wfo: NWSForecastOfficeIdSchema,
        x: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
        y: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(500)
          .exactOptional(),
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
      z.object({
        set: z.string(),
        timeOfDay: z.string(),
        first: z.string(),
        size: z
          .union([
            z.enum(['small', 'medium', 'large']),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(10).max(500),
            ),
          ])
          .exactOptional(),
        fontsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2).max(24),
          )
          .exactOptional(),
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
      z.object({
        set: z.string(),
        timeOfDay: z.string(),
        first: z.string(),
        second: z.string(),
        size: z
          .union([
            z.enum(['small', 'medium', 'large']),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(10).max(500),
            ),
          ])
          .exactOptional(),
        fontsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2).max(24),
          )
          .exactOptional(),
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
    .input(z.object({ area: z.enum(['a', 'e', 'g', 'h', 'p', 's', 'w']) })),
  getStationsStationIdObservations: oc
    .route({
      method: 'GET',
      path: '/stations/{stationId}/observations',
      description: 'Returns a list of observations for a given station',
      successDescription: 'A collection of observation records.',
    })
    .input(
      z.object({
        stationId: z.string(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
      }),
    ),
  getStationsStationIdObservationsLatest: oc
    .route({
      method: 'GET',
      path: '/stations/{stationId}/observations/latest',
      description: 'Returns the latest observation for a station',
      successDescription: 'An observation record.',
    })
    .input(z.object({ stationId: z.string(), require_qc: z.stringbool().exactOptional() })),
  getStationsStationIdObservationsTime: oc
    .route({
      method: 'GET',
      path: '/stations/{stationId}/observations/{time}',
      description: 'Returns a single observation.',
      successDescription: 'An observation record.',
    })
    .input(z.object({ stationId: z.string(), time: z.iso.datetime({ offset: true }) })),
  getStationsStationIdTafs: oc
    .route({
      method: 'GET',
      path: '/stations/{stationId}/tafs',
      description: 'Returns Terminal Aerodrome Forecasts for the specified airport station.',
      successDescription: 'success',
    })
    .input(z.object({ stationId: z.string() })),
  getStationsStationIdTafsDateTime: oc
    .route({
      method: 'GET',
      path: '/stations/{stationId}/tafs/{date}/{time}',
      description: 'Returns a single Terminal Aerodrome Forecast.',
      successDescription: 'success',
    })
    .input(z.object({ stationId: z.string(), date: DateSchema, time: TimeSchema })),
  getStations: oc
    .route({
      method: 'GET',
      path: '/stations',
      description: 'Returns a list of observation stations.',
      successDescription: 'A collection of observation stations.',
    })
    .input(
      z.object({
        id: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        state: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AreaCodeSchema),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(500)
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
  getStationsStationId: oc
    .route({
      method: 'GET',
      path: '/stations/{stationId}',
      description: 'Returns metadata about a given observation station',
      successDescription: 'success',
    })
    .input(z.object({ stationId: z.string() })),
  getOfficesOfficeId: oc
    .route({
      method: 'GET',
      path: '/offices/{officeId}',
      description: 'Returns metadata about a NWS forecast office',
      successDescription: 'success',
    })
    .input(z.object({ officeId: NWSOfficeIdSchema })),
  getOfficesOfficeIdBriefing: oc
    .route({
      method: 'GET',
      path: '/offices/{officeId}/briefing',
      description: 'Returns active briefing for an NWS office',
      successDescription: 'success',
    })
    .input(z.object({ officeId: NWSOfficeIdSchema })),
  getOfficesOfficeIdBriefingDownloadLatest: oc
    .route({
      method: 'GET',
      path: '/offices/{officeId}/briefing/download/latest',
      description: 'Returns the latest briefing for an office',
    })
    .input(z.object({ officeId: NWSOfficeIdSchema })),
  getOfficesOfficeIdBriefingDownloadBriefingId: oc
    .route({
      method: 'GET',
      path: '/offices/{officeId}/briefing/download/{briefingId}',
      description: 'Returns a briefing for an office',
      successDescription: 'success',
    })
    .input(z.object({ officeId: NWSOfficeIdSchema, briefingId: z.string() })),
  getOfficesOfficeIdHeadlinesHeadlineId: oc
    .route({
      method: 'GET',
      path: '/offices/{officeId}/headlines/{headlineId}',
      description: 'Returns a specific news headline for a given NWS office',
      successDescription: 'success',
    })
    .input(z.object({ officeId: NWSOfficeIdSchema, headlineId: z.string() })),
  getOfficesOfficeIdHeadlines: oc
    .route({
      method: 'GET',
      path: '/offices/{officeId}/headlines',
      description: 'Returns a list of news headlines for a given NWS office',
      successDescription: 'success',
    })
    .input(z.object({ officeId: NWSOfficeIdSchema })),
  getOfficesOfficeIdWeatherstories: oc
    .route({
      method: 'GET',
      path: '/offices/{officeId}/weatherstories',
      description: 'Returns active weather stories for an NWS office',
      successDescription: 'success',
    })
    .input(z.object({ officeId: NWSOfficeIdSchema })),
  getOfficesOfficeIdWeatherstoriesDownloadImageId: oc
    .route({
      method: 'GET',
      path: '/offices/{officeId}/weatherstories/download/{imageId}',
      description: 'Returns the image for a weather story',
      successDescription: 'success',
    })
    .input(z.object({ officeId: NWSOfficeIdSchema, imageId: z.string() })),
  getPointsLatitudeLongitude: oc
    .route({
      method: 'GET',
      path: '/points/{latitude},{longitude}',
      description: 'Returns metadata about a given latitude/longitude point',
      successDescription: 'success',
    })
    .input(
      z.object({
        latitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(-90).max(90).multipleOf(0.0001),
        ),
        longitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(-180).max(180).multipleOf(0.0001),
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
      z.object({
        latitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(-90).max(90).multipleOf(0.0001),
        ),
        longitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(-180).max(180).multipleOf(0.0001),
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
      z.object({
        latitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(-90).max(90).multipleOf(0.0001),
        ),
        longitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(-180).max(180).multipleOf(0.0001),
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
    .input(z.object({ reportingHost: z.string().exactOptional() })),
  getRadarServersId: oc
    .route({
      method: 'GET',
      path: '/radar/servers/{id}',
      description: 'Returns metadata about a given radar server',
      successDescription: 'success',
    })
    .input(z.object({ id: z.string(), reportingHost: z.string().exactOptional() })),
  getRadarSpgds: oc
    .route({
      method: 'GET',
      path: '/radar/spgds',
      description: 'Returns a list of radar spgds',
      successDescription: 'success',
    })
    .input(z.object({ published: ISO8601IntervalSchema.exactOptional() })),
  getRadarStations: oc
    .route({
      method: 'GET',
      path: '/radar/stations',
      description: 'Returns a list of radar stations',
      successDescription: 'success',
    })
    .input(
      z.object({
        stationType: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().regex(/^[A-Za-z0-9-]+$/)),
            ),
          )
          .exactOptional(),
        reportingHost: z.string().exactOptional(),
        host: z.string().exactOptional(),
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
      z.object({
        stationId: z.string(),
        reportingHost: z.string().exactOptional(),
        host: z.string().exactOptional(),
      }),
    ),
  getRadarStationsStationIdAlarms: oc
    .route({
      method: 'GET',
      path: '/radar/stations/{stationId}/alarms',
      description: 'Returns metadata about a given radar station alarms',
      successDescription: 'success',
    })
    .input(z.object({ stationId: z.string() })),
  getRadarQueuesHost: oc
    .route({
      method: 'GET',
      path: '/radar/queues/{host}',
      description: 'Returns metadata about a given radar queue',
      successDescription: 'success',
    })
    .input(
      z.object({
        host: z.enum(['rds', 'tds']),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .exactOptional(),
        arrived: ISO8601IntervalSchema.exactOptional(),
        created: ISO8601IntervalSchema.exactOptional(),
        published: ISO8601IntervalSchema.exactOptional(),
        station: z.string().exactOptional(),
        type: z.string().exactOptional(),
        feed: z.string().exactOptional(),
        resolution: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
      z.object({
        stationId: z.string(),
        time: ISO8601IntervalSchema.exactOptional(),
        interval: ISO8601DurationSchema.exactOptional(),
      }),
    ),
  getRadio: oc
    .route({
      method: 'GET',
      path: '/radio',
      description: 'Returns a collection of transmitters',
      successDescription: 'success',
    })
    .input(z.object({ cursor: z.string().exactOptional() })),
  getRadioCallSign: oc
    .route({
      method: 'GET',
      path: '/radio/{callSign}',
      description: 'Returns a single transmitter',
      successDescription: 'success',
    })
    .input(z.object({ callSign: z.string() })),
  getRadioCallSignBroadcast: oc
    .route({
      method: 'GET',
      path: '/radio/{callSign}/broadcast',
      description: 'Returns NOAA Weather Radio broadcast script for a transmitter',
      successDescription: 'success',
    })
    .input(z.object({ callSign: z.string() })),
  getProducts: oc
    .route({
      method: 'GET',
      path: '/products',
      description: 'Returns a list of text products',
      successDescription: 'success',
    })
    .input(
      z.object({
        location: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        office: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().regex(/^[A-Z]{4}$/)),
            ),
          )
          .exactOptional(),
        wmoid: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().regex(/^[A-Z]{4}\d{2}$/)),
            ),
          )
          .exactOptional(),
        type: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().regex(/^\w{3}$/)),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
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
    .input(z.object({ productId: z.string() })),
  getProductsTypesTypeId: oc
    .route({
      method: 'GET',
      path: '/products/types/{typeId}',
      description: 'Returns a list of text products of a given type',
      successDescription: 'success',
    })
    .input(z.object({ typeId: z.string() })),
  getProductsTypesTypeIdLocations: oc
    .route({
      method: 'GET',
      path: '/products/types/{typeId}/locations',
      description:
        'Returns a list of valid text product issuance locations for a given product type',
      successDescription: 'success',
    })
    .input(z.object({ typeId: z.string() })),
  getProductsLocationsLocationIdTypes: oc
    .route({
      method: 'GET',
      path: '/products/locations/{locationId}/types',
      description: 'Returns a list of valid text product types for a given issuance location',
      successDescription: 'success',
    })
    .input(z.object({ locationId: z.string() })),
  getProductsTypesTypeIdLocationsLocationId: oc
    .route({
      method: 'GET',
      path: '/products/types/{typeId}/locations/{locationId}',
      description: 'Returns a list of text products of a given type for a given issuance location',
      successDescription: 'success',
    })
    .input(z.object({ typeId: z.string(), locationId: z.string() })),
  getProductsTypesTypeIdLocationsLocationIdLatest: oc
    .route({
      method: 'GET',
      path: '/products/types/{typeId}/locations/{locationId}/latest',
      description:
        'Returns latest text products of a given type for a given issuance location with product text',
      successDescription: 'success',
    })
    .input(z.object({ typeId: z.string(), locationId: z.string() })),
  getZones: oc
    .route({
      method: 'GET',
      path: '/zones',
      description: 'Returns a list of zones',
      successDescription: 'success',
    })
    .input(
      z.object({
        id: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(NWSZoneIDSchema),
            ),
          )
          .exactOptional(),
        area: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AreaCodeSchema),
            ),
          )
          .exactOptional(),
        region: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(RegionCodeSchema),
            ),
          )
          .exactOptional(),
        type: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(NWSZoneTypeSchema),
            ),
          )
          .exactOptional(),
        point: PointStringSchema.exactOptional(),
        include_geometry: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        effective: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({
        type: NWSZoneTypeSchema,
        id: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(NWSZoneIDSchema),
            ),
          )
          .exactOptional(),
        area: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AreaCodeSchema),
            ),
          )
          .exactOptional(),
        region: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(RegionCodeSchema),
            ),
          )
          .exactOptional(),
        point: PointStringSchema.exactOptional(),
        include_geometry: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        effective: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({
        type: NWSZoneTypeSchema,
        zoneId: NWSZoneIDSchema,
        effective: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
  getZonesTypeZoneIdForecast: oc
    .route({
      method: 'GET',
      path: '/zones/{type}/{zoneId}/forecast',
      description: 'Returns the current zone forecast for a given zone',
      successDescription: 'success',
    })
    .input(z.object({ type: z.string(), zoneId: NWSZoneIDSchema })),
  getZonesTypeZoneIdRadio: oc
    .route({
      method: 'GET',
      path: '/zones/{type}/{zoneId}/radio',
      description: 'Returns transmitter object for a given zone',
      successDescription: 'success',
    })
    .input(z.object({ type: z.literal('county'), zoneId: NWSZoneIDSchema })),
  getZonesForecastZoneIdObservations: oc
    .route({
      method: 'GET',
      path: '/zones/forecast/{zoneId}/observations',
      description: 'Returns a list of observations for a given zone',
      successDescription: 'success',
    })
    .input(
      z.object({
        zoneId: NWSZoneIDSchema,
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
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
      z.object({
        zoneId: NWSZoneIDSchema,
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(500)
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
}
