import { os } from '@orpc/server'
import { type } from 'arktype'
import { Psd2RegistrationLogSchema, Psd2RegistrationSchema } from '../components'

export const getPsd2Registrations = os
  .route({
    method: 'GET',
    path: '/psd2-registrations',
    tags: ['Banks'],
    summary: 'Get details on all psd2 registrations',
    successDescription: 'psd2registrations',
  })
  .input(type({ 'expand?': type('string') }))
  .output(
    type({
      psd2registrations: type(Psd2RegistrationSchema).array(),
      'total?': type('number').describe('total number of results'),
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
    type({
      'id_psd2-registration': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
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
    type({
      id_psd2registration: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'min_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'max_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'expand?': type('string'),
    }),
  )
  .output(
    type({
      psd2registrationlogs: type(Psd2RegistrationLogSchema).array(),
      'total?': type('number').describe('total number of results'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
