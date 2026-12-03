import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ATSUIdentifierSchema,
  DateSchema,
  NWSCenterWeatherServiceUnitIdSchema,
  SigmetSequenceNumberSchema,
  TimeSchema,
} from '../components'

export const getAviationCwsusCwsuId = os
  .route({
    method: 'GET',
    path: '/aviation/cwsus/{cwsuId}',
    description: 'Returns metadata about a Center Weather Service Unit',
    successDescription: 'success',
  })
  .input(type({ cwsuId: NWSCenterWeatherServiceUnitIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAviationCwsusCwsuIdCwas = os
  .route({
    method: 'GET',
    path: '/aviation/cwsus/{cwsuId}/cwas',
    description: 'Returns a list of Center Weather Advisories from a CWSU',
    successDescription: 'success',
  })
  .input(type({ cwsuId: NWSCenterWeatherServiceUnitIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAviationCwsusCwsuIdCwasDateSequence = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAviationSigmets = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAviationSigmetsAtsu = os
  .route({
    method: 'GET',
    path: '/aviation/sigmets/{atsu}',
    description: 'Returns a list of SIGMET/AIRMETs for the specified ATSU',
    successDescription: 'success',
  })
  .input(type({ atsu: ATSUIdentifierSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAviationSigmetsAtsuDate = os
  .route({
    method: 'GET',
    path: '/aviation/sigmets/{atsu}/{date}',
    description: 'Returns a list of SIGMET/AIRMETs for the specified ATSU for the specified date',
    successDescription: 'success',
  })
  .input(type({ atsu: ATSUIdentifierSchema, date: DateSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAviationSigmetsAtsuDateTime = os
  .route({
    method: 'GET',
    path: '/aviation/sigmets/{atsu}/{date}/{time}',
    description: 'Returns a specific SIGMET/AIRMET',
    successDescription: 'success',
  })
  .input(type({ atsu: ATSUIdentifierSchema, date: DateSchema, time: TimeSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
