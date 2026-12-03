import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'status?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'actual' | 'exercise' | 'system' | 'test' | 'draft'").array(),
          ),
        ),
        'message_type?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'alert' | 'update' | 'cancel'").array(),
          ),
        ),
        'event?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type('string').and(/^[A-Za-z0-9 ]+$/)).array(),
          ),
        ),
        'code?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type('string').and(/^\w{3}$/)).array(),
          ),
        ),
        'area?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AreaCodeSchema).array(),
          ),
        ),
        'point?': PointStringSchema,
        'region?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(MarineRegionCodeSchema).array(),
          ),
        ),
        'region_type?': type("'land' | 'marine'"),
        'zone?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(NWSZoneIDSchema).array(),
          ),
        ),
        'urgency?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AlertUrgencySchema).array(),
          ),
        ),
        'severity?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AlertSeveritySchema).array(),
          ),
        ),
        'certainty?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AlertCertaintySchema).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'cursor?': type('string'),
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
      type({
        'status?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'actual' | 'exercise' | 'system' | 'test' | 'draft'").array(),
          ),
        ),
        'message_type?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'alert' | 'update' | 'cancel'").array(),
          ),
        ),
        'event?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type('string').and(/^[A-Za-z0-9 ]+$/)).array(),
          ),
        ),
        'code?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type('string').and(/^\w{3}$/)).array(),
          ),
        ),
        'area?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AreaCodeSchema).array(),
          ),
        ),
        'point?': PointStringSchema,
        'region?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(MarineRegionCodeSchema).array(),
          ),
        ),
        'region_type?': type("'land' | 'marine'"),
        'zone?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(NWSZoneIDSchema).array(),
          ),
        ),
        'urgency?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AlertUrgencySchema).array(),
          ),
        ),
        'severity?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AlertSeveritySchema).array(),
          ),
        ),
        'certainty?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AlertCertaintySchema).array(),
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
    .input(type({ zoneId: NWSZoneIDSchema })),
  getAlertsActiveAreaArea: oc
    .route({
      method: 'GET',
      path: '/alerts/active/area/{area}',
      description: 'Returns active alerts for the given area (state or marine area)',
      successDescription: 'A collection of active alerts.',
    })
    .input(type({ area: AreaCodeSchema })),
  getAlertsActiveRegionRegion: oc
    .route({
      method: 'GET',
      path: '/alerts/active/region/{region}',
      description: 'Returns active alerts for the given marine region',
      successDescription: 'A collection of active alerts.',
    })
    .input(type({ region: MarineRegionCodeSchema })),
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
    .input(type({ id: AlertIdSchema })),
  getAviationCwsusCwsuId: oc
    .route({
      method: 'GET',
      path: '/aviation/cwsus/{cwsuId}',
      description: 'Returns metadata about a Center Weather Service Unit',
      successDescription: 'success',
    })
    .input(type({ cwsuId: NWSCenterWeatherServiceUnitIdSchema })),
  getAviationCwsusCwsuIdCwas: oc
    .route({
      method: 'GET',
      path: '/aviation/cwsus/{cwsuId}/cwas',
      description: 'Returns a list of Center Weather Advisories from a CWSU',
      successDescription: 'success',
    })
    .input(type({ cwsuId: NWSCenterWeatherServiceUnitIdSchema })),
  getAviationCwsusCwsuIdCwasDateSequence: oc
    .route({
      method: 'GET',
      path: '/aviation/cwsus/{cwsuId}/cwas/{date}/{sequence}',
      description: 'Returns a list of Center Weather Advisories from a CWSU',
      successDescription: 'success',
    })
    .input(
      type({
        cwsuId: NWSCenterWeatherServiceUnitIdSchema,
        date: DateSchema,
        sequence: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 100'),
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
      type({
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'date?': DateSchema,
        'atsu?': ATSUIdentifierSchema,
        'sequence?': SigmetSequenceNumberSchema,
      }),
    ),
  getAviationSigmetsAtsu: oc
    .route({
      method: 'GET',
      path: '/aviation/sigmets/{atsu}',
      description: 'Returns a list of SIGMET/AIRMETs for the specified ATSU',
      successDescription: 'success',
    })
    .input(type({ atsu: ATSUIdentifierSchema })),
  getAviationSigmetsAtsuDate: oc
    .route({
      method: 'GET',
      path: '/aviation/sigmets/{atsu}/{date}',
      description: 'Returns a list of SIGMET/AIRMETs for the specified ATSU for the specified date',
      successDescription: 'success',
    })
    .input(type({ atsu: ATSUIdentifierSchema, date: DateSchema })),
  getAviationSigmetsAtsuDateTime: oc
    .route({
      method: 'GET',
      path: '/aviation/sigmets/{atsu}/{date}/{time}',
      description: 'Returns a specific SIGMET/AIRMET',
      successDescription: 'success',
    })
    .input(type({ atsu: ATSUIdentifierSchema, date: DateSchema, time: TimeSchema })),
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
      type({
        wfo: NWSForecastOfficeIdSchema,
        x: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        y: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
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
      type({
        wfo: NWSForecastOfficeIdSchema,
        x: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        y: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'units?': GridpointForecastUnitsSchema,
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
      type({
        wfo: NWSForecastOfficeIdSchema,
        x: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        y: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'units?': GridpointForecastUnitsSchema,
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
      type({
        wfo: NWSForecastOfficeIdSchema,
        x: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        y: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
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
      type({
        set: type('string'),
        timeOfDay: type('string'),
        first: type('string'),
        'size?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'small' | 'medium' | 'large'"),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 10 & number.integer <= 500'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'fontsize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2 & number.integer <= 24'),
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
      type({
        set: type('string'),
        timeOfDay: type('string'),
        first: type('string'),
        second: type('string'),
        'size?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'small' | 'medium' | 'large'"),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 10 & number.integer <= 500'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'fontsize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2 & number.integer <= 24'),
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
    .input(type({ area: type("'a' | 'e' | 'g' | 'h' | 'p' | 's' | 'w'") })),
  getStationsStationIdObservations: oc
    .route({
      method: 'GET',
      path: '/stations/{stationId}/observations',
      description: 'Returns a list of observations for a given station',
      successDescription: 'A collection of observation records.',
    })
    .input(
      type({
        stationId: type('string'),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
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
      type({
        stationId: type('string'),
        'require_qc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        stationId: type('string'),
        time: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
    .input(type({ stationId: type('string') })),
  getStationsStationIdTafsDateTime: oc
    .route({
      method: 'GET',
      path: '/stations/{stationId}/tafs/{date}/{time}',
      description: 'Returns a single Terminal Aerodrome Forecast.',
      successDescription: 'success',
    })
    .input(type({ stationId: type('string'), date: DateSchema, time: TimeSchema })),
  getStations: oc
    .route({
      method: 'GET',
      path: '/stations',
      description: 'Returns a list of observation stations.',
      successDescription: 'A collection of observation stations.',
    })
    .input(
      type({
        'id?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'state?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AreaCodeSchema).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'cursor?': type('string'),
      }),
    ),
  getStationsStationId: oc
    .route({
      method: 'GET',
      path: '/stations/{stationId}',
      description: 'Returns metadata about a given observation station',
      successDescription: 'success',
    })
    .input(type({ stationId: type('string') })),
  getOfficesOfficeId: oc
    .route({
      method: 'GET',
      path: '/offices/{officeId}',
      description: 'Returns metadata about a NWS forecast office',
      successDescription: 'success',
    })
    .input(type({ officeId: NWSOfficeIdSchema })),
  getOfficesOfficeIdBriefing: oc
    .route({
      method: 'GET',
      path: '/offices/{officeId}/briefing',
      description: 'Returns active briefing for an NWS office',
      successDescription: 'success',
    })
    .input(type({ officeId: NWSOfficeIdSchema })),
  getOfficesOfficeIdBriefingDownloadLatest: oc
    .route({
      method: 'GET',
      path: '/offices/{officeId}/briefing/download/latest',
      description: 'Returns the latest briefing for an office',
    })
    .input(type({ officeId: NWSOfficeIdSchema })),
  getOfficesOfficeIdBriefingDownloadBriefingId: oc
    .route({
      method: 'GET',
      path: '/offices/{officeId}/briefing/download/{briefingId}',
      description: 'Returns a briefing for an office',
      successDescription: 'success',
    })
    .input(type({ officeId: NWSOfficeIdSchema, briefingId: type('string') })),
  getOfficesOfficeIdHeadlinesHeadlineId: oc
    .route({
      method: 'GET',
      path: '/offices/{officeId}/headlines/{headlineId}',
      description: 'Returns a specific news headline for a given NWS office',
      successDescription: 'success',
    })
    .input(type({ officeId: NWSOfficeIdSchema, headlineId: type('string') })),
  getOfficesOfficeIdHeadlines: oc
    .route({
      method: 'GET',
      path: '/offices/{officeId}/headlines',
      description: 'Returns a list of news headlines for a given NWS office',
      successDescription: 'success',
    })
    .input(type({ officeId: NWSOfficeIdSchema })),
  getOfficesOfficeIdWeatherstories: oc
    .route({
      method: 'GET',
      path: '/offices/{officeId}/weatherstories',
      description: 'Returns active weather stories for an NWS office',
      successDescription: 'success',
    })
    .input(type({ officeId: NWSOfficeIdSchema })),
  getOfficesOfficeIdWeatherstoriesDownloadImageId: oc
    .route({
      method: 'GET',
      path: '/offices/{officeId}/weatherstories/download/{imageId}',
      description: 'Returns the image for a weather story',
      successDescription: 'success',
    })
    .input(type({ officeId: NWSOfficeIdSchema, imageId: type('string') })),
  getPointsLatitudeLongitude: oc
    .route({
      method: 'GET',
      path: '/points/{latitude},{longitude}',
      description: 'Returns metadata about a given latitude/longitude point',
      successDescription: 'success',
    })
    .input(
      type({
        latitude: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= -90 & number <= 90 & number % 0.0001'),
        longitude: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= -180 & number <= 180 & number % 0.0001'),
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
      type({
        latitude: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= -90 & number <= 90 & number % 0.0001'),
        longitude: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= -180 & number <= 180 & number % 0.0001'),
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
      type({
        latitude: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= -90 & number <= 90 & number % 0.0001'),
        longitude: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= -180 & number <= 180 & number % 0.0001'),
      }),
    ),
  getRadarServers: oc
    .route({
      method: 'GET',
      path: '/radar/servers',
      description: 'Returns a list of radar servers',
      successDescription: 'success',
    })
    .input(type({ 'reportingHost?': type('string') })),
  getRadarServersId: oc
    .route({
      method: 'GET',
      path: '/radar/servers/{id}',
      description: 'Returns metadata about a given radar server',
      successDescription: 'success',
    })
    .input(type({ id: type('string'), 'reportingHost?': type('string') })),
  getRadarSpgds: oc
    .route({
      method: 'GET',
      path: '/radar/spgds',
      description: 'Returns a list of radar spgds',
      successDescription: 'success',
    })
    .input(type({ 'published?': ISO8601IntervalSchema })),
  getRadarStations: oc
    .route({
      method: 'GET',
      path: '/radar/stations',
      description: 'Returns a list of radar stations',
      successDescription: 'success',
    })
    .input(
      type({
        'stationType?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type('string').and(/^[A-Za-z0-9-]+$/)).array(),
          ),
        ),
        'reportingHost?': type('string'),
        'host?': type('string'),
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
      type({
        stationId: type('string'),
        'reportingHost?': type('string'),
        'host?': type('string'),
      }),
    ),
  getRadarStationsStationIdAlarms: oc
    .route({
      method: 'GET',
      path: '/radar/stations/{stationId}/alarms',
      description: 'Returns metadata about a given radar station alarms',
      successDescription: 'success',
    })
    .input(type({ stationId: type('string') })),
  getRadarQueuesHost: oc
    .route({
      method: 'GET',
      path: '/radar/queues/{host}',
      description: 'Returns metadata about a given radar queue',
      successDescription: 'success',
    })
    .input(
      type({
        host: type("'rds' | 'tds'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50000'),
        'arrived?': ISO8601IntervalSchema,
        'created?': ISO8601IntervalSchema,
        'published?': ISO8601IntervalSchema,
        'station?': type('string'),
        'type?': type('string'),
        'feed?': type('string'),
        'resolution?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        stationId: type('string'),
        'time?': ISO8601IntervalSchema,
        'interval?': ISO8601DurationSchema,
      }),
    ),
  getRadio: oc
    .route({
      method: 'GET',
      path: '/radio',
      description: 'Returns a collection of transmitters',
      successDescription: 'success',
    })
    .input(type({ 'cursor?': type('string') })),
  getRadioCallSign: oc
    .route({
      method: 'GET',
      path: '/radio/{callSign}',
      description: 'Returns a single transmitter',
      successDescription: 'success',
    })
    .input(type({ callSign: type('string') })),
  getRadioCallSignBroadcast: oc
    .route({
      method: 'GET',
      path: '/radio/{callSign}/broadcast',
      description: 'Returns NOAA Weather Radio broadcast script for a transmitter',
      successDescription: 'success',
    })
    .input(type({ callSign: type('string') })),
  getProducts: oc
    .route({
      method: 'GET',
      path: '/products',
      description: 'Returns a list of text products',
      successDescription: 'success',
    })
    .input(
      type({
        'location?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'office?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type('string').and(/^[A-Z]{4}$/)).array(),
          ),
        ),
        'wmoid?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type('string').and(/^[A-Z]{4}\d{2}$/)).array(),
          ),
        ),
        'type?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type('string').and(/^\w{3}$/)).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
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
    .input(type({ productId: type('string') })),
  getProductsTypesTypeId: oc
    .route({
      method: 'GET',
      path: '/products/types/{typeId}',
      description: 'Returns a list of text products of a given type',
      successDescription: 'success',
    })
    .input(type({ typeId: type('string') })),
  getProductsTypesTypeIdLocations: oc
    .route({
      method: 'GET',
      path: '/products/types/{typeId}/locations',
      description:
        'Returns a list of valid text product issuance locations for a given product type',
      successDescription: 'success',
    })
    .input(type({ typeId: type('string') })),
  getProductsLocationsLocationIdTypes: oc
    .route({
      method: 'GET',
      path: '/products/locations/{locationId}/types',
      description: 'Returns a list of valid text product types for a given issuance location',
      successDescription: 'success',
    })
    .input(type({ locationId: type('string') })),
  getProductsTypesTypeIdLocationsLocationId: oc
    .route({
      method: 'GET',
      path: '/products/types/{typeId}/locations/{locationId}',
      description: 'Returns a list of text products of a given type for a given issuance location',
      successDescription: 'success',
    })
    .input(type({ typeId: type('string'), locationId: type('string') })),
  getProductsTypesTypeIdLocationsLocationIdLatest: oc
    .route({
      method: 'GET',
      path: '/products/types/{typeId}/locations/{locationId}/latest',
      description:
        'Returns latest text products of a given type for a given issuance location with product text',
      successDescription: 'success',
    })
    .input(type({ typeId: type('string'), locationId: type('string') })),
  getZones: oc
    .route({
      method: 'GET',
      path: '/zones',
      description: 'Returns a list of zones',
      successDescription: 'success',
    })
    .input(
      type({
        'id?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(NWSZoneIDSchema).array(),
          ),
        ),
        'area?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AreaCodeSchema).array(),
          ),
        ),
        'region?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(RegionCodeSchema).array(),
          ),
        ),
        'type?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(NWSZoneTypeSchema).array(),
          ),
        ),
        'point?': PointStringSchema,
        'include_geometry?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'effective?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        type: NWSZoneTypeSchema,
        'id?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(NWSZoneIDSchema).array(),
          ),
        ),
        'area?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AreaCodeSchema).array(),
          ),
        ),
        'region?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(RegionCodeSchema).array(),
          ),
        ),
        'point?': PointStringSchema,
        'include_geometry?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'effective?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        type: NWSZoneTypeSchema,
        zoneId: NWSZoneIDSchema,
        'effective?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
    .input(type({ type: type('string'), zoneId: NWSZoneIDSchema })),
  getZonesTypeZoneIdRadio: oc
    .route({
      method: 'GET',
      path: '/zones/{type}/{zoneId}/radio',
      description: 'Returns transmitter object for a given zone',
      successDescription: 'success',
    })
    .input(type({ type: type("'county'"), zoneId: NWSZoneIDSchema })),
  getZonesForecastZoneIdObservations: oc
    .route({
      method: 'GET',
      path: '/zones/forecast/{zoneId}/observations',
      description: 'Returns a list of observations for a given zone',
      successDescription: 'success',
    })
    .input(
      type({
        zoneId: NWSZoneIDSchema,
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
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
      type({
        zoneId: NWSZoneIDSchema,
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'cursor?': type('string'),
      }),
    ),
}
