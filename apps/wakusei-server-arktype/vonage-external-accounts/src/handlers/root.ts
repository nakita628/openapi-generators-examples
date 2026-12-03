import { os } from '@orpc/server'
import { type } from 'arktype'
import { AccountResponseSchema, GetAllAccountResponseSchema } from '../components'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['Account'],
    summary: 'Retrieve all accounts you own',
    successDescription: 'OK.',
  })
  .input(
    type({
      'provider?': type("'messenger' | 'viber_service_msg' | 'whatsapp'"),
      'page_number?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      '_embedded?': type(GetAllAccountResponseSchema).array(),
      '_links?': type({
        'first?': type({ 'href?': 'string' }),
        'last?': type({ 'href?': 'string' }),
        'next?': type({ 'href?': 'string' }),
        'prev?': type({ 'href?': 'string' }),
        'self?': type({ 'href?': 'string' }),
      }),
      'page_number?': 'number.integer',
      'page_size?': 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProviderExternalIdApplications = os
  .route({
    method: 'POST',
    path: '/{provider}/{external_id}/applications',
    tags: ['Application'],
    summary: 'Link application to an account',
    successDescription: 'OK.',
  })
  .input(
    type({
      provider: type("'messenger' | 'viber_service_msg' | 'whatsapp'"),
      external_id: type('string'),
      application: type('string').describe(
        'There is just one application allowed per an account. The application type must be type "messages". For more information please see [Application API Spec](https://developer.nexmo.com/api/application.v2)',
      ),
    }),
  )
  .output(AccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProviderExternalIdApplicationsApplicationId = os
  .route({
    method: 'DELETE',
    path: '/{provider}/{external_id}/applications/{application_id}',
    tags: ['Application'],
    summary: 'Unlink application from an account',
    successStatus: 204,
    successDescription: 'No Content.',
  })
  .input(
    type({
      provider: type("'messenger' | 'viber_service_msg' | 'whatsapp'"),
      external_id: type('string'),
      application_id: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
