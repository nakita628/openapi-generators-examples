import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      telephonyConversationId: z.string().max(2048),
      timestamp: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0).max(9223372036854776000),
        )
        .default(0)
        .exactOptional(),
      numberOfEntries: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1).max(100),
        )
        .default(25)
        .exactOptional(),
      direction: z.enum(['AFTER', 'BEFORE', 'BOTH']).default('AFTER').exactOptional(),
      journalFilter: z
        .enum([
          'ALL',
          'MISSED',
          'DIALED',
          'RECEIVED',
          'DIVERTED',
          'VOICEMAILS',
          'UNHERAD_VOICEMAILS',
        ])
        .default('ALL')
        .exactOptional(),
    }),
  )
  .output(z.array(ConversationItemSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
