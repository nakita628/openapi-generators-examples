import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConversationItemSchema } from '../components'

export const getTelephonyDeviceInfos = os
  .route({
    method: 'GET',
    path: '/telephony/deviceInfos',
    tags: ['Telephony'],
    summary: 'Get devices infos',
    description: 'Get the device infos of the requesting user\nOauthScopes: READ_USER_PROFILE',
    successDescription: 'Device infos successfully retrieved',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTelephonyTelephonyConversationId = os
  .route({
    method: 'GET',
    path: '/telephony/telephonyConversationId',
    tags: ['Telephony'],
    summary: 'Get telephony conversation id',
    description:
      'Get telephony conversation id for requesting client\nOauthScopes: READ_CONVERSATIONS',
    successDescription: 'Telephony conversation id successfully retrieved',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTelephonyTelephonyConversationIdJournal = os
  .route({
    method: 'GET',
    path: '/telephony/{telephonyConversationId}/journal',
    tags: ['Telephony'],
    summary: 'Get journal',
    description: 'Get telephony journal\nOauthScopes: READ_CONVERSATIONS',
    successDescription: 'Journal successfully retrieved',
  })
  .input(
    type({
      telephonyConversationId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      'timestamp?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 9223372036854776000'),
      'numberOfEntries?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1 & number <= 100'),
      'direction?': type("'AFTER' | 'BEFORE' | 'BOTH'"),
      'journalFilter?': type(
        "'ALL' | 'MISSED' | 'DIALED' | 'RECEIVED' | 'DIVERTED' | 'VOICEMAILS' | 'UNHERAD_VOICEMAILS'",
      ),
    }),
  )
  .output(type(ConversationItemSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
