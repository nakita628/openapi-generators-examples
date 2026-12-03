import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      telephonyConversationId: v.pipe(v.string(), v.maxCodePoints(2048)),
      timestamp: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0, maximum: 9223372036854776000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0),
              v.maxValue(9223372036854776000),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      numberOfEntries: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      direction: v.optional(v.optional(v.picklist(['AFTER', 'BEFORE', 'BOTH']), 'AFTER')),
      journalFilter: v.optional(
        v.optional(
          v.picklist([
            'ALL',
            'MISSED',
            'DIALED',
            'RECEIVED',
            'DIVERTED',
            'VOICEMAILS',
            'UNHERAD_VOICEMAILS',
          ]),
          'ALL',
        ),
      ),
    }),
  )
  .output(v.array(ConversationItemSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
