import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ cwsuId: NWSCenterWeatherServiceUnitIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAviationCwsusCwsuIdCwas = os
  .route({
    method: 'GET',
    path: '/aviation/cwsus/{cwsuId}/cwas',
    description: 'Returns a list of Center Weather Advisories from a CWSU',
    successDescription: 'success',
  })
  .input(v.object({ cwsuId: NWSCenterWeatherServiceUnitIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAviationCwsusCwsuIdCwasDateSequence = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAviationSigmetsAtsu = os
  .route({
    method: 'GET',
    path: '/aviation/sigmets/{atsu}',
    description: 'Returns a list of SIGMET/AIRMETs for the specified ATSU',
    successDescription: 'success',
  })
  .input(v.object({ atsu: ATSUIdentifierSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAviationSigmetsAtsuDate = os
  .route({
    method: 'GET',
    path: '/aviation/sigmets/{atsu}/{date}',
    description: 'Returns a list of SIGMET/AIRMETs for the specified ATSU for the specified date',
    successDescription: 'success',
  })
  .input(v.object({ atsu: ATSUIdentifierSchema, date: DateSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAviationSigmetsAtsuDateTime = os
  .route({
    method: 'GET',
    path: '/aviation/sigmets/{atsu}/{date}/{time}',
    description: 'Returns a specific SIGMET/AIRMET',
    successDescription: 'success',
  })
  .input(v.object({ atsu: ATSUIdentifierSchema, date: DateSchema, time: TimeSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
