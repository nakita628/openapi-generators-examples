import { os } from '@orpc/server'
import * as v from 'valibot'
import { Psd2RegistrationLogSchema, Psd2RegistrationSchema } from '../components'

export const getPsd2Registrations = os
  .route({
    method: 'GET',
    path: '/psd2-registrations',
    tags: ['Banks'],
    summary: 'Get details on all psd2 registrations',
    successDescription: 'psd2registrations',
  })
  .input(v.object({ expand: v.optional(v.string()) }))
  .output(
    v.object({
      psd2registrations: v.array(Psd2RegistrationSchema),
      total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
    v.object({
      'id_psd2-registration': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      expand: v.optional(v.string()),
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
    v.object({
      id_psd2registration: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      min_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      max_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      expand: v.optional(v.string()),
    }),
  )
  .output(
    v.object({
      psd2registrationlogs: v.array(Psd2RegistrationLogSchema),
      total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
