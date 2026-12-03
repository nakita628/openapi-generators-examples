import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ cwsuId: NWSCenterWeatherServiceUnitIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAviationCwsusCwsuIdCwas = os
  .route({
    method: 'GET',
    path: '/aviation/cwsus/{cwsuId}/cwas',
    description: 'Returns a list of Center Weather Advisories from a CWSU',
    successDescription: 'success',
  })
  .input(z.object({ cwsuId: NWSCenterWeatherServiceUnitIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAviationCwsusCwsuIdCwasDateSequence = os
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
    z.object({
      start: z.iso.datetime({ offset: true }).exactOptional(),
      end: z.iso.datetime({ offset: true }).exactOptional(),
      date: DateSchema.exactOptional(),
      atsu: ATSUIdentifierSchema.exactOptional(),
      sequence: SigmetSequenceNumberSchema.exactOptional(),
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
  .input(z.object({ atsu: ATSUIdentifierSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAviationSigmetsAtsuDate = os
  .route({
    method: 'GET',
    path: '/aviation/sigmets/{atsu}/{date}',
    description: 'Returns a list of SIGMET/AIRMETs for the specified ATSU for the specified date',
    successDescription: 'success',
  })
  .input(z.object({ atsu: ATSUIdentifierSchema, date: DateSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAviationSigmetsAtsuDateTime = os
  .route({
    method: 'GET',
    path: '/aviation/sigmets/{atsu}/{date}/{time}',
    description: 'Returns a specific SIGMET/AIRMET',
    successDescription: 'success',
  })
  .input(z.object({ atsu: ATSUIdentifierSchema, date: DateSchema, time: TimeSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
