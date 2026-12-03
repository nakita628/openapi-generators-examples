import { os } from '@orpc/server'
import * as z from 'zod'
import { Psd2RegistrationLogSchema, Psd2RegistrationSchema } from '../components'

export const getPsd2Registrations = os
  .route({
    method: 'GET',
    path: '/psd2-registrations',
    tags: ['Banks'],
    summary: 'Get details on all psd2 registrations',
    successDescription: 'psd2registrations',
  })
  .input(z.object({ expand: z.string().exactOptional() }))
  .output(
    z.object({
      psd2registrations: z.array(Psd2RegistrationSchema),
      total: z.number().meta({ description: 'total number of results' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPsd2RegistrationsIdPsd2Registration = os
  .route({
    method: 'GET',
    path: '/psd2-registrations/{id_psd2-registration}',
    tags: ['Banks'],
    summary: 'Get details for a given psd2 registration',
    successDescription: 'Successful GET on Psd2Registration resource',
  })
  .input(
    z.object({
      'id_psd2-registration': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      expand: z.string().exactOptional(),
    }),
  )
  .output(Psd2RegistrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPsd2RegistrationsIdPsd2registrationLogs = os
  .route({
    method: 'GET',
    path: '/psd2-registrations/{id_psd2registration}/logs',
    tags: ['Banks'],
    summary: 'Get psd2 registration logs.',
    description:
      'Get logs of psd2 registration. By default, it selects logs for the last month. You can use "min_date" and "max_date" to change boundary dates.<br><br>',
    successDescription: 'psd2registrationlogs',
  })
  .input(
    z.object({
      id_psd2registration: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      min_date: z.iso.date().exactOptional(),
      max_date: z.iso.date().exactOptional(),
      expand: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      psd2registrationlogs: z.array(Psd2RegistrationLogSchema),
      total: z.number().meta({ description: 'total number of results' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
