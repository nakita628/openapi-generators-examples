import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AlertLogGetSchema,
  AlertLogStatusCodeGetSchema,
  AlertServiceGetSchema,
  AlertServicePostSchema,
  AlertServiceTransportCodeGetSchema,
  CreditsConsumptionGetSchema,
  HttpMethodCodeGetSchema,
  MediaObjectGetSchema,
  MonitorGetSchema,
  MonitorPostSchema,
  MonitorStatusCodeGetSchema,
  MonitorStatusLogGetSchema,
  MonitorTypeCodeGetSchema,
  PartitionGetSchema,
  PartitionPostSchema,
  PingGetSchema,
  PingMethodCodeGetSchema,
  PingPostSchema,
  TeamInvitationGetSchema,
  TeamInvitationPostSchema,
  TeamMemberGetSchema,
  TeamMemberRoleCodeGetSchema,
  TimezoneCodeGetSchema,
  TransportAlertaGetSchema,
  TransportAlertaPostSchema,
  TransportAllMySmsGetSchema,
  TransportAllMySmsPostSchema,
  TransportAmazonSnsGetSchema,
  TransportAmazonSnsPostSchema,
  TransportBandwidthGetSchema,
  TransportBandwidthPostSchema,
  TransportChatworkGetSchema,
  TransportChatworkPostSchema,
  TransportClickSendGetSchema,
  TransportClickSendPostSchema,
  TransportClickatellGetSchema,
  TransportClickatellPostSchema,
  TransportContactEveryoneGetSchema,
  TransportContactEveryonePostSchema,
  TransportDiscordGetSchema,
  TransportDiscordPostSchema,
  TransportEmailGetSchema,
  TransportEmailPostSchema,
  TransportEngagespotGetSchema,
  TransportEngagespotPostSchema,
  TransportEsendexGetSchema,
  TransportEsendexPostSchema,
  TransportExpoGetSchema,
  TransportExpoPostSchema,
  TransportFirebaseGetSchema,
  TransportFirebasePostSchema,
  TransportFortySixElksGetSchema,
  TransportFortySixElksPostSchema,
  TransportFreeMobileGetSchema,
  TransportFreeMobilePostSchema,
  TransportFreshdeskGetSchema,
  TransportFreshdeskPostSchema,
  TransportGatewayApiGetSchema,
  TransportGatewayApiPostSchema,
  TransportGitterGetSchema,
  TransportGitterPostSchema,
  TransportGoogleChatGetSchema,
  TransportGoogleChatPostSchema,
  TransportGotifyGetSchema,
  TransportGotifyPostSchema,
  TransportHelpScoutGetSchema,
  TransportHelpScoutPostSchema,
  TransportInfobipGetSchema,
  TransportInfobipPostSchema,
  TransportIqsmsGetSchema,
  TransportIqsmsPostSchema,
  TransportKazInfoTehGetSchema,
  TransportKazInfoTehPostSchema,
  TransportLightSmsGetSchema,
  TransportLightSmsPostSchema,
  TransportLineNotifyGetSchema,
  TransportLineNotifyPostSchema,
  TransportLinkedInGetSchema,
  TransportLinkedInPostSchema,
  TransportMailjetGetSchema,
  TransportMailjetPostSchema,
  TransportMastodonGetSchema,
  TransportMastodonPostSchema,
  TransportMattermostGetSchema,
  TransportMattermostPostSchema,
  TransportMercureGetSchema,
  TransportMercurePostSchema,
  TransportMessageBirdGetSchema,
  TransportMessageBirdPostSchema,
  TransportMessageMediaGetSchema,
  TransportMessageMediaPostSchema,
  TransportMicrosoftTeamsGetSchema,
  TransportMicrosoftTeamsPostSchema,
  TransportMobytGetSchema,
  TransportMobytPostSchema,
  TransportOctopushGetSchema,
  TransportOctopushPostSchema,
  TransportOneSignalGetSchema,
  TransportOneSignalPostSchema,
  TransportOpsgenieGetSchema,
  TransportOpsgeniePostSchema,
  TransportOrangeSmsGetSchema,
  TransportOrangeSmsPostSchema,
  TransportOvhCloudGetSchema,
  TransportOvhCloudPostSchema,
  TransportPagerDutyGetSchema,
  TransportPagerDutyPostSchema,
  TransportPagerTreeGetSchema,
  TransportPagerTreePostSchema,
  TransportPlivoGetSchema,
  TransportPlivoPostSchema,
  TransportPushbulletGetSchema,
  TransportPushbulletPostSchema,
  TransportPushoverGetSchema,
  TransportPushoverPostSchema,
  TransportPushyGetSchema,
  TransportPushyPostSchema,
  TransportRingCentralGetSchema,
  TransportRingCentralPostSchema,
  TransportRocketChatGetSchema,
  TransportRocketChatPostSchema,
  TransportSendberryGetSchema,
  TransportSendberryPostSchema,
  TransportSendinblueGetSchema,
  TransportSendinbluePostSchema,
  TransportSimpleTextinGetSchema,
  TransportSimpleTextinPostSchema,
  TransportSinchGetSchema,
  TransportSinchPostSchema,
  TransportSlackGetSchema,
  TransportSlackPostSchema,
  TransportSms77GetSchema,
  TransportSms77PostSchema,
  TransportSmsBiurasGetSchema,
  TransportSmsBiurasPostSchema,
  TransportSmsFactorGetSchema,
  TransportSmsFactorPostSchema,
  TransportSmsapiGetSchema,
  TransportSmsapiPostSchema,
  TransportSmscGetSchema,
  TransportSmscPostSchema,
  TransportSmsmodeGetSchema,
  TransportSmsmodePostSchema,
  TransportSpotHitGetSchema,
  TransportSpotHitPostSchema,
  TransportTelegramGetSchema,
  TransportTelegramPostSchema,
  TransportTelnyxGetSchema,
  TransportTelnyxPostSchema,
  TransportTermiiGetSchema,
  TransportTermiiPostSchema,
  TransportTrelloGetSchema,
  TransportTrelloPostSchema,
  TransportTurboSmsGetSchema,
  TransportTurboSmsPostSchema,
  TransportTwilioGetSchema,
  TransportTwilioPostSchema,
  TransportTwitterGetSchema,
  TransportTwitterPostSchema,
  TransportVonageGetSchema,
  TransportVonagePostSchema,
  TransportWebhookGetSchema,
  TransportWebhookPostSchema,
  TransportYunpianGetSchema,
  TransportYunpianPostSchema,
  TransportZendeskGetSchema,
  TransportZendeskPostSchema,
  TransportZulipGetSchema,
  TransportZulipPostSchema,
  UserAccountGetSchema,
  UserAccountLevelCodeGetSchema,
} from '../components'

export const getApiAlertLog = os
  .route({
    method: 'GET',
    path: '/api/alert-log',
    tags: ['AlertLog'],
    summary: 'Retrieves the collection of AlertLog resources.',
    description: 'Retrieves the collection of AlertLog resources.',
    successDescription: 'AlertLog collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'monitor?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'monitor[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'alertService?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'alertService[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'alertLogStatusCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'alertLogStatusCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(AlertLogGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAlertLogStatusCode = os
  .route({
    method: 'GET',
    path: '/api/alert-log-status-code',
    tags: ['AlertLogStatusCode'],
    summary: 'Retrieves the collection of AlertLogStatusCode resources.',
    description: 'Retrieves the collection of AlertLogStatusCode resources.',
    successDescription: 'AlertLogStatusCode collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(AlertLogStatusCodeGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAlertLogStatusCodeId = os
  .route({
    method: 'GET',
    path: '/api/alert-log-status-code/{id}',
    tags: ['AlertLogStatusCode'],
    summary: 'Retrieves a AlertLogStatusCode resource.',
    description: 'Retrieves a AlertLogStatusCode resource.',
    successDescription: 'AlertLogStatusCode resource',
  })
  .input(type({ id: type('string') }))
  .output(AlertLogStatusCodeGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAlertLogId = os
  .route({
    method: 'GET',
    path: '/api/alert-log/{id}',
    tags: ['AlertLog'],
    summary: 'Retrieves a AlertLog resource.',
    description: 'Retrieves a AlertLog resource.',
    successDescription: 'AlertLog resource',
  })
  .input(type({ id: type('string') }))
  .output(AlertLogGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAlertService = os
  .route({
    method: 'GET',
    path: '/api/alert-service',
    tags: ['AlertService'],
    summary: 'Retrieves the collection of AlertService resources.',
    description: 'Retrieves the collection of AlertService resources.',
    successDescription: 'AlertService collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(AlertServiceGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAlertService = os
  .route({
    method: 'POST',
    path: '/api/alert-service',
    tags: ['AlertService'],
    summary: 'Creates a AlertService resource.',
    description: 'Creates a AlertService resource.',
    successStatus: 201,
    successDescription: 'AlertService resource created',
  })
  .input(AlertServicePostSchema)
  .output(AlertServiceGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAlertServiceTransportCode = os
  .route({
    method: 'GET',
    path: '/api/alert-service-transport-code',
    tags: ['AlertServiceTransportCode'],
    summary: 'Retrieves the collection of AlertServiceTransportCode resources.',
    description: 'Retrieves the collection of AlertServiceTransportCode resources.',
    successDescription: 'AlertServiceTransportCode collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(AlertServiceTransportCodeGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAlertServiceTransportCodeId = os
  .route({
    method: 'GET',
    path: '/api/alert-service-transport-code/{id}',
    tags: ['AlertServiceTransportCode'],
    summary: 'Retrieves a AlertServiceTransportCode resource.',
    description: 'Retrieves a AlertServiceTransportCode resource.',
    successDescription: 'AlertServiceTransportCode resource',
  })
  .input(type({ id: type('string') }))
  .output(AlertServiceTransportCodeGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAlertServiceId = os
  .route({
    method: 'GET',
    path: '/api/alert-service/{id}',
    tags: ['AlertService'],
    summary: 'Retrieves a AlertService resource.',
    description: 'Retrieves a AlertService resource.',
    successDescription: 'AlertService resource',
  })
  .input(type({ id: type('string') }))
  .output(AlertServiceGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiAlertServiceId = os
  .route({
    method: 'PUT',
    path: '/api/alert-service/{id}',
    tags: ['AlertService'],
    summary: 'Replaces the AlertService resource.',
    description: 'Replaces the AlertService resource.',
    successDescription: 'AlertService resource updated',
  })
  .input(
    type({
      id: type('string'),
      alertServiceName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the alert service. Max 255 characters.'),
      'alertServiceNotes?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
        ),
      )
        .or('null')
        .describe(
          'Notes about the alert service. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        ),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      'mediaObjects?': type('string[]').describe(
        'Media objects that must be sent with each alert. Only applicable when you use your own email alert services.',
      ),
      recipientEmailAddress: type(
        type('string.email').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The email address where alerts will be sent.'),
      recipientPhoneNumber: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe(
          'The phone number where alerts will be sent. Ensure that the number format complies with the external transport service that will send the alert.',
        ),
      'transportAlerta?': type('string | null'),
      'transportAllMySms?': type('string | null'),
      'transportAmazonSns?': type('string | null'),
      'transportBandwidth?': type('string | null'),
      'transportChatwork?': type('string | null'),
      'transportClickSend?': type('string | null'),
      'transportClickatell?': type('string | null'),
      'transportContactEveryone?': type('string | null'),
      'transportDiscord?': type('string | null'),
      'transportEmail?': type('string | null'),
      'transportEngagespot?': type('string | null'),
      'transportEsendex?': type('string | null'),
      'transportExpo?': type('string | null'),
      'transportFirebase?': type('string | null'),
      'transportFortySixElks?': type('string | null'),
      'transportFreeMobile?': type('string | null'),
      'transportFreshdesk?': type('string | null'),
      'transportGatewayApi?': type('string | null'),
      'transportGitter?': type('string | null'),
      'transportGoogleChat?': type('string | null'),
      'transportGotify?': type('string | null'),
      'transportHelpScout?': type('string | null'),
      'transportInfobip?': type('string | null'),
      'transportIqsms?': type('string | null'),
      'transportKazInfoTeh?': type('string | null'),
      'transportLightSms?': type('string | null'),
      'transportLineNotify?': type('string | null'),
      'transportLinkedIn?': type('string | null'),
      'transportMailjet?': type('string | null'),
      'transportMastodon?': type('string | null'),
      'transportMattermost?': type('string | null'),
      'transportMercure?': type('string | null'),
      'transportMessageBird?': type('string | null'),
      'transportMessageMedia?': type('string | null'),
      'transportMicrosoftTeams?': type('string | null'),
      'transportMobyt?': type('string | null'),
      'transportOctopush?': type('string | null'),
      'transportOneSignal?': type('string | null'),
      'transportOpsgenie?': type('string | null'),
      'transportOrangeSms?': type('string | null'),
      'transportOvhCloud?': type('string | null'),
      'transportPagerDuty?': type('string | null'),
      'transportPagerTree?': type('string | null'),
      'transportPlivo?': type('string | null'),
      'transportPushbullet?': type('string | null'),
      'transportPushover?': type('string | null'),
      'transportPushy?': type('string | null'),
      'transportRingCentral?': type('string | null'),
      'transportRocketChat?': type('string | null'),
      'transportSendberry?': type('string | null'),
      'transportSendinblue?': type('string | null'),
      'transportSimpleTextin?': type('string | null'),
      'transportSinch?': type('string | null'),
      'transportSlack?': type('string | null'),
      'transportSms77?': type('string | null'),
      'transportSmsBiuras?': type('string | null'),
      'transportSmsFactor?': type('string | null'),
      'transportSmsapi?': type('string | null'),
      'transportSmsc?': type('string | null'),
      'transportSmsmode?': type('string | null'),
      'transportSpotHit?': type('string | null'),
      'transportTelegram?': type('string | null'),
      'transportTelnyx?': type('string | null'),
      'transportTermii?': type('string | null'),
      'transportTrello?': type('string | null'),
      'transportTurboSms?': type('string | null'),
      'transportTwilio?': type('string | null'),
      'transportTwitter?': type('string | null'),
      'transportVonage?': type('string | null'),
      'transportWebhook?': type('string | null'),
      'transportYunpian?': type('string | null'),
      'transportZendesk?': type('string | null'),
      'transportZulip?': type('string | null'),
    }),
  )
  .output(AlertServiceGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAlertServiceId = os
  .route({
    method: 'DELETE',
    path: '/api/alert-service/{id}',
    tags: ['AlertService'],
    summary: 'Removes the AlertService resource.',
    description: 'Removes the AlertService resource.',
    successStatus: 204,
    successDescription: 'AlertService resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCreditsConsumption = os
  .route({
    method: 'GET',
    path: '/api/credits-consumption',
    tags: ['CreditsConsumption'],
    summary: 'Retrieves the collection of CreditsConsumption resources.',
    description: 'Retrieves the collection of CreditsConsumption resources.',
    successDescription: 'CreditsConsumption collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(CreditsConsumptionGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCreditsConsumptionId = os
  .route({
    method: 'GET',
    path: '/api/credits-consumption/{id}',
    tags: ['CreditsConsumption'],
    summary: 'Retrieves a CreditsConsumption resource.',
    description: 'Retrieves a CreditsConsumption resource.',
    successDescription: 'CreditsConsumption resource',
  })
  .input(type({ id: type('string') }))
  .output(CreditsConsumptionGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHttpMethodCode = os
  .route({
    method: 'GET',
    path: '/api/http-method-code',
    tags: ['HttpMethodCode'],
    summary: 'Retrieves the collection of HttpMethodCode resources.',
    description: 'Retrieves the collection of HttpMethodCode resources.',
    successDescription: 'HttpMethodCode collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(HttpMethodCodeGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHttpMethodCodeId = os
  .route({
    method: 'GET',
    path: '/api/http-method-code/{id}',
    tags: ['HttpMethodCode'],
    summary: 'Retrieves a HttpMethodCode resource.',
    description: 'Retrieves a HttpMethodCode resource.',
    successDescription: 'HttpMethodCode resource',
  })
  .input(type({ id: type('string') }))
  .output(HttpMethodCodeGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMediaObject = os
  .route({
    method: 'GET',
    path: '/api/media-object',
    tags: ['MediaObject'],
    summary: 'Retrieves the collection of MediaObject resources.',
    description: 'Retrieves the collection of MediaObject resources.',
    successDescription: 'MediaObject collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(MediaObjectGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiMediaObject = os
  .route({
    method: 'POST',
    path: '/api/media-object',
    tags: ['MediaObject'],
    summary: 'Creates a MediaObject resource.',
    description: 'Creates a MediaObject resource.',
    successStatus: 201,
    successDescription: 'MediaObject resource created',
  })
  .output(MediaObjectGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMediaObjectId = os
  .route({
    method: 'GET',
    path: '/api/media-object/{id}',
    tags: ['MediaObject'],
    summary: 'Retrieves a MediaObject resource.',
    description: 'Retrieves a MediaObject resource.',
    successDescription: 'MediaObject resource',
  })
  .input(type({ id: type('string') }))
  .output(MediaObjectGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiMediaObjectId = os
  .route({
    method: 'DELETE',
    path: '/api/media-object/{id}',
    tags: ['MediaObject'],
    summary: 'Removes the MediaObject resource.',
    description: 'Removes the MediaObject resource.',
    successStatus: 204,
    successDescription: 'MediaObject resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMonitor = os
  .route({
    method: 'GET',
    path: '/api/monitor',
    tags: ['Monitor'],
    summary: 'Retrieves the collection of Monitor resources.',
    description: 'Retrieves the collection of Monitor resources.',
    successDescription: 'Monitor collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(MonitorGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiMonitor = os
  .route({
    method: 'POST',
    path: '/api/monitor',
    tags: ['Monitor'],
    summary: 'Creates a Monitor resource.',
    description: 'Creates a Monitor resource.',
    successStatus: 201,
    successDescription: 'Monitor resource created',
  })
  .input(MonitorPostSchema)
  .output(MonitorGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMonitorStatusCode = os
  .route({
    method: 'GET',
    path: '/api/monitor-status-code',
    tags: ['MonitorStatusCode'],
    summary: 'Retrieves the collection of MonitorStatusCode resources.',
    description: 'Retrieves the collection of MonitorStatusCode resources.',
    successDescription: 'MonitorStatusCode collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(MonitorStatusCodeGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMonitorStatusCodeId = os
  .route({
    method: 'GET',
    path: '/api/monitor-status-code/{id}',
    tags: ['MonitorStatusCode'],
    summary: 'Retrieves a MonitorStatusCode resource.',
    description: 'Retrieves a MonitorStatusCode resource.',
    successDescription: 'MonitorStatusCode resource',
  })
  .input(type({ id: type('string') }))
  .output(MonitorStatusCodeGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMonitorStatusLog = os
  .route({
    method: 'GET',
    path: '/api/monitor-status-log',
    tags: ['MonitorStatusLog'],
    summary: 'Retrieves the collection of MonitorStatusLog resources.',
    description: 'Retrieves the collection of MonitorStatusLog resources.',
    successDescription: 'MonitorStatusLog collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'monitor?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'monitor[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'monitorStatusCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'monitorStatusCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(MonitorStatusLogGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMonitorStatusLogId = os
  .route({
    method: 'GET',
    path: '/api/monitor-status-log/{id}',
    tags: ['MonitorStatusLog'],
    summary: 'Retrieves a MonitorStatusLog resource.',
    description: 'Retrieves a MonitorStatusLog resource.',
    successDescription: 'MonitorStatusLog resource',
  })
  .input(type({ id: type('string') }))
  .output(MonitorStatusLogGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMonitorTypeCode = os
  .route({
    method: 'GET',
    path: '/api/monitor-type-code',
    tags: ['MonitorTypeCode'],
    summary: 'Retrieves the collection of MonitorTypeCode resources.',
    description: 'Retrieves the collection of MonitorTypeCode resources.',
    successDescription: 'MonitorTypeCode collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(MonitorTypeCodeGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMonitorTypeCodeId = os
  .route({
    method: 'GET',
    path: '/api/monitor-type-code/{id}',
    tags: ['MonitorTypeCode'],
    summary: 'Retrieves a MonitorTypeCode resource.',
    description: 'Retrieves a MonitorTypeCode resource.',
    successDescription: 'MonitorTypeCode resource',
  })
  .input(type({ id: type('string') }))
  .output(MonitorTypeCodeGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMonitorId = os
  .route({
    method: 'GET',
    path: '/api/monitor/{id}',
    tags: ['Monitor'],
    summary: 'Retrieves a Monitor resource.',
    description: 'Retrieves a Monitor resource.',
    successDescription: 'Monitor resource',
  })
  .input(type({ id: type('string') }))
  .output(MonitorGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiMonitorId = os
  .route({
    method: 'PUT',
    path: '/api/monitor/{id}',
    tags: ['Monitor'],
    summary: 'Replaces the Monitor resource.',
    description: 'Replaces the Monitor resource.',
    successDescription: 'Monitor resource updated',
  })
  .input(
    type({
      id: type('string'),
      'alertPayloadExtended?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 2100000 || ctx.mustBe('at most 2100000 characters'),
        ),
      )
        .or('null')
        .describe(
          'Payload that must be sent in the body of each alert when you use your own email or webhook alert services. This is the body for email alerts and the request body for webhook alerts. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 2 MB characters.',
        ),
      'alertPayloadShort?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      )
        .or('null')
        .describe(
          'Payload that must be sent in the body of each alert when you use your own short message alert services. This also serves as the subject for email alerts. Not used for webhooks. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 100 characters.',
        ),
      'alertServices?': type('string[]').describe(
        'The alert services that are related to this resource.',
      ),
      'allowUnauthenticatedPings?': type('boolean').describe(
        'Indicates that the monitor will accept pings that are not OAuth authenticated.',
      ),
      'contentCheckMustNotExist?': type('boolean').describe(
        'Indicates that the Web Content monitor must verify the absence of the text or the Xpath node, and dispatch an alert if it is present. The default behavior is to verify the presence of the text or the Xpath node, and dispatch an alert if it is absent.',
      ),
      'contentCheckText?': type('string | null').describe(
        'The text (case-insensitive) that must or must not be present at the contentCheckUrl. If contentCheckXpathFilter is supplied, then the only the text within that nodes is evaluated, otherwise text on the entire web page is evaluated.',
      ),
      'contentCheckUrl?': type('string.url | null').describe(
        'The URL that the Web Content monitor type must evaluate for the specified conditions.',
      ),
      'contentCheckXpathFilter?': type('string | null').describe(
        'The Xpath filter (<a href="https://en.wikipedia.org/wiki/XPath">Xpath</a>, <a href="https://devhints.io/xpath">Xpath Cheatsheet</a>) that selects a specific node in the HTML of the target web page. If contentCheckText is supplied, then only the text within the selected node is evaluated. If contentCheckText is left empty, then the presence or the absence of the selected node is evaluated.',
      ),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      'graceSeconds?': type('number.integer | null').describe(
        'The number of grace seconds after expiry of the time when the next ping was expected, before raising an alert. The number of grace seconds to allow before classifying a Measured Monitor task duration as an anomaly.',
      ),
      'intervalDays?': type('number.integer >= 0 | null').describe(
        'The number of days in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
      ),
      'intervalHours?': type('number.integer >= 0 | null').describe(
        'The number of hours in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
      ),
      'intervalMinutes?': type('number.integer >= 0 | null').describe(
        'The number of minutes in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
      ),
      'intervalMonths?': type('number.integer >= 0 | null').describe(
        'The number of months in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
      ),
      'intervalSeconds?': type('number.integer >= 0 | null').describe(
        'The number of seconds in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
      ),
      'intervalYears?': type('number.integer >= 0 | null').describe(
        'The number of years in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
      ),
      'isMonitorPaused?': type('boolean').describe(
        'Indicates that the monitor is paused and will not send alerts.',
      ),
      monitorName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the monitor. Max 255 characters.'),
      'monitorNotes?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
        ),
      )
        .or('null')
        .describe(
          'Notes about the monitor. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        ),
      'publicDescription?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
        ),
      )
        .or('null')
        .describe(
          'A text description of the monitor that is accessible to unauthenticated users that receive an alert from the monitor. Formatting using Markdown is allowed. HTML will be removed.',
        ),
      'startMonitorAt?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'When to start the Regular Interval type monitor or Heartbeat type monitor, or when to send the first alert of the Scheduled Repeatable Alert monitor. Cannot be blank for a Regular Interval, Heartbeat, or Scheduled Repeatable Alert type monitor, must be blank for other monitors types. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored.',
        ),
      timezoneCode: type('string').describe(
        'The timezone of the monitor. Dates and times in alerts and reports will be in this time zone.',
      ),
      'webResponseSecondsLimit?': type('number.integer >= 0 | null').describe(
        'The time in seconds that the Web Response monitor type must allow for the web page to respond.',
      ),
      'webResponseUrl?': type('string.url | null').describe(
        'The URL that the Web Response monitor type must evaluate for the specified conditions.',
      ),
    }),
  )
  .output(MonitorGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiMonitorId = os
  .route({
    method: 'DELETE',
    path: '/api/monitor/{id}',
    tags: ['Monitor'],
    summary: 'Removes the Monitor resource.',
    description: 'Removes the Monitor resource.',
    successStatus: 204,
    successDescription: 'Monitor resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPartition = os
  .route({
    method: 'GET',
    path: '/api/partition',
    tags: ['Partition'],
    summary: 'Retrieves the collection of Partition resources.',
    description: 'Retrieves the collection of Partition resources.',
    successDescription: 'Partition collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(PartitionGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPartition = os
  .route({
    method: 'POST',
    path: '/api/partition',
    tags: ['Partition'],
    summary: 'Creates a Partition resource.',
    description: 'Creates a Partition resource.',
    successStatus: 201,
    successDescription: 'Partition resource created',
  })
  .input(PartitionPostSchema)
  .output(PartitionGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPartitionId = os
  .route({
    method: 'GET',
    path: '/api/partition/{id}',
    tags: ['Partition'],
    summary: 'Retrieves a Partition resource.',
    description: 'Retrieves a Partition resource.',
    successDescription: 'Partition resource',
  })
  .input(type({ id: type('string') }))
  .output(PartitionGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPartitionId = os
  .route({
    method: 'PUT',
    path: '/api/partition/{id}',
    tags: ['Partition'],
    summary: 'Replaces the Partition resource.',
    description: 'Replaces the Partition resource.',
    successDescription: 'Partition resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      partitionName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the partition. Max 255 characters.'),
      'partitionNotes?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
        ),
      )
        .or('null')
        .describe(
          'Notes about the partition. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        ),
    }),
  )
  .output(PartitionGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPartitionId = os
  .route({
    method: 'DELETE',
    path: '/api/partition/{id}',
    tags: ['Partition'],
    summary: 'Removes the Partition resource.',
    description: 'Removes the Partition resource.',
    successStatus: 204,
    successDescription: 'Partition resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPing = os
  .route({
    method: 'GET',
    path: '/api/ping',
    tags: ['Ping'],
    summary: 'Retrieves the collection of Ping resources.',
    description: 'Retrieves the collection of Ping resources.',
    successDescription: 'Ping collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'monitor?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'monitor[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(PingGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPing = os
  .route({
    method: 'POST',
    path: '/api/ping',
    tags: ['Ping'],
    summary: 'Creates a Ping resource.',
    description: 'Creates a Ping resource.',
    successStatus: 201,
    successDescription: 'Ping resource created',
  })
  .input(PingPostSchema)
  .output(PingGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPingMethodCode = os
  .route({
    method: 'GET',
    path: '/api/ping-method-code',
    tags: ['PingMethodCode'],
    summary: 'Retrieves the collection of PingMethodCode resources.',
    description: 'Retrieves the collection of PingMethodCode resources.',
    successDescription: 'PingMethodCode collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(PingMethodCodeGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPingMethodCodeId = os
  .route({
    method: 'GET',
    path: '/api/ping-method-code/{id}',
    tags: ['PingMethodCode'],
    summary: 'Retrieves a PingMethodCode resource.',
    description: 'Retrieves a PingMethodCode resource.',
    successDescription: 'PingMethodCode resource',
  })
  .input(type({ id: type('string') }))
  .output(PingMethodCodeGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPingId = os
  .route({
    method: 'GET',
    path: '/api/ping/{id}',
    tags: ['Ping'],
    summary: 'Retrieves a Ping resource.',
    description: 'Retrieves a Ping resource.',
    successDescription: 'Ping resource',
  })
  .input(type({ id: type('string') }))
  .output(PingGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTeamInvitation = os
  .route({
    method: 'GET',
    path: '/api/team-invitation',
    tags: ['TeamInvitation'],
    summary: 'Retrieves the collection of TeamInvitation resources.',
    description: 'Retrieves the collection of TeamInvitation resources.',
    successDescription: 'TeamInvitation collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'inviteeEmail?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'inviteeEmail[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TeamInvitationGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTeamInvitation = os
  .route({
    method: 'POST',
    path: '/api/team-invitation',
    tags: ['TeamInvitation'],
    summary: 'Creates a TeamInvitation resource.',
    description: 'Creates a TeamInvitation resource.',
    successStatus: 201,
    successDescription: 'TeamInvitation resource created',
  })
  .input(TeamInvitationPostSchema)
  .output(TeamInvitationGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTeamInvitationId = os
  .route({
    method: 'GET',
    path: '/api/team-invitation/{id}',
    tags: ['TeamInvitation'],
    summary: 'Retrieves a TeamInvitation resource.',
    description: 'Retrieves a TeamInvitation resource.',
    successDescription: 'TeamInvitation resource',
  })
  .input(type({ id: type('string') }))
  .output(TeamInvitationGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTeamInvitationId = os
  .route({
    method: 'DELETE',
    path: '/api/team-invitation/{id}',
    tags: ['TeamInvitation'],
    summary: 'Removes the TeamInvitation resource.',
    description: 'Removes the TeamInvitation resource.',
    successStatus: 204,
    successDescription: 'TeamInvitation resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTeamMember = os
  .route({
    method: 'GET',
    path: '/api/team-member',
    tags: ['TeamMember'],
    summary: 'Retrieves the collection of TeamMember resources.',
    description: 'Retrieves the collection of TeamMember resources.',
    successDescription: 'TeamMember collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'userAccount?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'userAccount[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TeamMemberGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTeamMemberRoleCode = os
  .route({
    method: 'GET',
    path: '/api/team-member-role-code',
    tags: ['TeamMemberRoleCode'],
    summary: 'Retrieves the collection of TeamMemberRoleCode resources.',
    description: 'Retrieves the collection of TeamMemberRoleCode resources.',
    successDescription: 'TeamMemberRoleCode collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TeamMemberRoleCodeGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTeamMemberRoleCodeId = os
  .route({
    method: 'GET',
    path: '/api/team-member-role-code/{id}',
    tags: ['TeamMemberRoleCode'],
    summary: 'Retrieves a TeamMemberRoleCode resource.',
    description: 'Retrieves a TeamMemberRoleCode resource.',
    successDescription: 'TeamMemberRoleCode resource',
  })
  .input(type({ id: type('string') }))
  .output(TeamMemberRoleCodeGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTeamMemberId = os
  .route({
    method: 'GET',
    path: '/api/team-member/{id}',
    tags: ['TeamMember'],
    summary: 'Retrieves a TeamMember resource.',
    description: 'Retrieves a TeamMember resource.',
    successDescription: 'TeamMember resource',
  })
  .input(type({ id: type('string') }))
  .output(TeamMemberGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTeamMemberId = os
  .route({
    method: 'PUT',
    path: '/api/team-member/{id}',
    tags: ['TeamMember'],
    summary: 'Replaces the TeamMember resource.',
    description: 'Replaces the TeamMember resource.',
    successDescription: 'TeamMember resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      teamMemberRoleCode: type('string | null').describe(
        'The role of the team member on the team.',
      ),
    }),
  )
  .output(TeamMemberGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTeamMemberId = os
  .route({
    method: 'DELETE',
    path: '/api/team-member/{id}',
    tags: ['TeamMember'],
    summary: 'Removes the TeamMember resource.',
    description: 'Removes the TeamMember resource.',
    successStatus: 204,
    successDescription: 'TeamMember resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTimezoneCode = os
  .route({
    method: 'GET',
    path: '/api/timezone-code',
    tags: ['TimezoneCode'],
    summary: 'Retrieves the collection of TimezoneCode resources.',
    description: 'Retrieves the collection of TimezoneCode resources.',
    successDescription: 'TimezoneCode collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TimezoneCodeGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTimezoneCodeId = os
  .route({
    method: 'GET',
    path: '/api/timezone-code/{id}',
    tags: ['TimezoneCode'],
    summary: 'Retrieves a TimezoneCode resource.',
    description: 'Retrieves a TimezoneCode resource.',
    successDescription: 'TimezoneCode resource',
  })
  .input(type({ id: type('string') }))
  .output(TimezoneCodeGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportAlerta = os
  .route({
    method: 'GET',
    path: '/api/transport-alerta',
    tags: ['TransportAlerta'],
    summary: 'Retrieves the collection of TransportAlerta resources.',
    description: 'Retrieves the collection of TransportAlerta resources.',
    successDescription: 'TransportAlerta collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportAlertaGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportAlerta = os
  .route({
    method: 'POST',
    path: '/api/transport-alerta',
    tags: ['TransportAlerta'],
    summary: 'Creates a TransportAlerta resource.',
    description: 'Creates a TransportAlerta resource.',
    successStatus: 201,
    successDescription: 'TransportAlerta resource created',
  })
  .input(TransportAlertaPostSchema)
  .output(TransportAlertaGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportAlertaId = os
  .route({
    method: 'GET',
    path: '/api/transport-alerta/{id}',
    tags: ['TransportAlerta'],
    summary: 'Retrieves a TransportAlerta resource.',
    description: 'Retrieves a TransportAlerta resource.',
    successDescription: 'TransportAlerta resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportAlertaGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportAlertaId = os
  .route({
    method: 'PUT',
    path: '/api/transport-alerta/{id}',
    tags: ['TransportAlerta'],
    summary: 'Replaces the TransportAlerta resource.',
    description: 'Replaces the TransportAlerta resource.',
    successDescription: 'TransportAlerta resource updated',
  })
  .input(
    type({
      id: type('string'),
      alertaApiKey: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The API key for the Alerta service.'),
      'alertaCorrelate?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The comma-separated list of related event names for the Alerta service.'),
      'alertaEnvironment?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The environment value for the Alerta service.'),
      alertaEvent: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The event value for the Alerta service.'),
      'alertaGroup?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The group value for the Alerta service.'),
      alertaHost: type(
        type(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      )
        .or('null')
        .describe('The host name for the Alerta service (omit the "https://" part).'),
      'alertaOrigin?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The origin value for the Alerta service.'),
      alertaResource: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The resource value for the Alerta service.'),
      'alertaService?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The comma-separated list of affected services for the Alerta service.'),
      'alertaSeverity?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The severity value for the Alerta service.'),
      'alertaStatus?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The status value for the Alerta service.'),
      'alertaTags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The comma-separated list of tags for the Alerta service.'),
      'alertaType?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The type value for the Alerta service.'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportAlertaGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportAlertaId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-alerta/{id}',
    tags: ['TransportAlerta'],
    summary: 'Removes the TransportAlerta resource.',
    description: 'Removes the TransportAlerta resource.',
    successStatus: 204,
    successDescription: 'TransportAlerta resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportAllMySms = os
  .route({
    method: 'GET',
    path: '/api/transport-all-my-sms',
    tags: ['TransportAllMySms'],
    summary: 'Retrieves the collection of TransportAllMySms resources.',
    description: 'Retrieves the collection of TransportAllMySms resources.',
    successDescription: 'TransportAllMySms collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportAllMySmsGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportAllMySms = os
  .route({
    method: 'POST',
    path: '/api/transport-all-my-sms',
    tags: ['TransportAllMySms'],
    summary: 'Creates a TransportAllMySms resource.',
    description: 'Creates a TransportAllMySms resource.',
    successStatus: 201,
    successDescription: 'TransportAllMySms resource created',
  })
  .input(TransportAllMySmsPostSchema)
  .output(TransportAllMySmsGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportAllMySmsId = os
  .route({
    method: 'GET',
    path: '/api/transport-all-my-sms/{id}',
    tags: ['TransportAllMySms'],
    summary: 'Retrieves a TransportAllMySms resource.',
    description: 'Retrieves a TransportAllMySms resource.',
    successDescription: 'TransportAllMySms resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportAllMySmsGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportAllMySmsId = os
  .route({
    method: 'PUT',
    path: '/api/transport-all-my-sms/{id}',
    tags: ['TransportAllMySms'],
    summary: 'Replaces the TransportAllMySms resource.',
    description: 'Replaces the TransportAllMySms resource.',
    successDescription: 'TransportAllMySms resource updated',
  })
  .input(
    type({
      id: type('string'),
      allMySmsApiKey: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The API key for the Allmysms service. Stored in encrypted format.'),
      'allMySmsFrom?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The sender value (default 36180) for the Allmysms service.'),
      allMySmsLogin: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The login credential for the Allmysms service.'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportAllMySmsGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportAllMySmsId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-all-my-sms/{id}',
    tags: ['TransportAllMySms'],
    summary: 'Removes the TransportAllMySms resource.',
    description: 'Removes the TransportAllMySms resource.',
    successStatus: 204,
    successDescription: 'TransportAllMySms resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportAmazonSns = os
  .route({
    method: 'GET',
    path: '/api/transport-amazon-sns',
    tags: ['TransportAmazonSns'],
    summary: 'Retrieves the collection of TransportAmazonSns resources.',
    description: 'Retrieves the collection of TransportAmazonSns resources.',
    successDescription: 'TransportAmazonSns collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportAmazonSnsGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportAmazonSns = os
  .route({
    method: 'POST',
    path: '/api/transport-amazon-sns',
    tags: ['TransportAmazonSns'],
    summary: 'Creates a TransportAmazonSns resource.',
    description: 'Creates a TransportAmazonSns resource.',
    successStatus: 201,
    successDescription: 'TransportAmazonSns resource created',
  })
  .input(TransportAmazonSnsPostSchema)
  .output(TransportAmazonSnsGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportAmazonSnsId = os
  .route({
    method: 'GET',
    path: '/api/transport-amazon-sns/{id}',
    tags: ['TransportAmazonSns'],
    summary: 'Retrieves a TransportAmazonSns resource.',
    description: 'Retrieves a TransportAmazonSns resource.',
    successDescription: 'TransportAmazonSns resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportAmazonSnsGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportAmazonSnsId = os
  .route({
    method: 'PUT',
    path: '/api/transport-amazon-sns/{id}',
    tags: ['TransportAmazonSns'],
    summary: 'Replaces the TransportAmazonSns resource.',
    description: 'Replaces the TransportAmazonSns resource.',
    successDescription: 'TransportAmazonSns resource updated',
  })
  .input(
    type({
      id: type('string'),
      amazonSnsAccessKey: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The access key for the Amazon SNS service.'),
      amazonSnsRegion: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The region for the Amazon SNS service.'),
      amazonSnsSecretKey: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The secret key for the Amazon SNS service. Stored in encrypted format.'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportAmazonSnsGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportAmazonSnsId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-amazon-sns/{id}',
    tags: ['TransportAmazonSns'],
    summary: 'Removes the TransportAmazonSns resource.',
    description: 'Removes the TransportAmazonSns resource.',
    successStatus: 204,
    successDescription: 'TransportAmazonSns resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportBandwidth = os
  .route({
    method: 'GET',
    path: '/api/transport-bandwidth',
    tags: ['TransportBandwidth'],
    summary: 'Retrieves the collection of TransportBandwidth resources.',
    description: 'Retrieves the collection of TransportBandwidth resources.',
    successDescription: 'TransportBandwidth collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportBandwidthGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportBandwidth = os
  .route({
    method: 'POST',
    path: '/api/transport-bandwidth',
    tags: ['TransportBandwidth'],
    summary: 'Creates a TransportBandwidth resource.',
    description: 'Creates a TransportBandwidth resource.',
    successStatus: 201,
    successDescription: 'TransportBandwidth resource created',
  })
  .input(TransportBandwidthPostSchema)
  .output(TransportBandwidthGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportBandwidthId = os
  .route({
    method: 'GET',
    path: '/api/transport-bandwidth/{id}',
    tags: ['TransportBandwidth'],
    summary: 'Retrieves a TransportBandwidth resource.',
    description: 'Retrieves a TransportBandwidth resource.',
    successDescription: 'TransportBandwidth resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportBandwidthGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportBandwidthId = os
  .route({
    method: 'PUT',
    path: '/api/transport-bandwidth/{id}',
    tags: ['TransportBandwidth'],
    summary: 'Replaces the TransportBandwidth resource.',
    description: 'Replaces the TransportBandwidth resource.',
    successDescription: 'TransportBandwidth resource updated',
  })
  .input(
    type({
      id: type('string'),
      bandwidthAccountId: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The account ID value for the Bandwidth service.'),
      bandwidthApplicationId: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The application ID value for the Bandwidth service.'),
      bandwidthFrom: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The from value for the Bandwidth service.'),
      bandwidthPassword: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The password for the Bandwidth service. Stored in encrypted format.'),
      bandwidthUsername: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The username for the Bandwidth service.'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportBandwidthGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportBandwidthId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-bandwidth/{id}',
    tags: ['TransportBandwidth'],
    summary: 'Removes the TransportBandwidth resource.',
    description: 'Removes the TransportBandwidth resource.',
    successStatus: 204,
    successDescription: 'TransportBandwidth resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportChatwork = os
  .route({
    method: 'GET',
    path: '/api/transport-chatwork',
    tags: ['TransportChatwork'],
    summary: 'Retrieves the collection of TransportChatwork resources.',
    description: 'Retrieves the collection of TransportChatwork resources.',
    successDescription: 'TransportChatwork collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportChatworkGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportChatwork = os
  .route({
    method: 'POST',
    path: '/api/transport-chatwork',
    tags: ['TransportChatwork'],
    summary: 'Creates a TransportChatwork resource.',
    description: 'Creates a TransportChatwork resource.',
    successStatus: 201,
    successDescription: 'TransportChatwork resource created',
  })
  .input(TransportChatworkPostSchema)
  .output(TransportChatworkGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportChatworkId = os
  .route({
    method: 'GET',
    path: '/api/transport-chatwork/{id}',
    tags: ['TransportChatwork'],
    summary: 'Retrieves a TransportChatwork resource.',
    description: 'Retrieves a TransportChatwork resource.',
    successDescription: 'TransportChatwork resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportChatworkGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportChatworkId = os
  .route({
    method: 'PUT',
    path: '/api/transport-chatwork/{id}',
    tags: ['TransportChatwork'],
    summary: 'Replaces the TransportChatwork resource.',
    description: 'Replaces the TransportChatwork resource.',
    successDescription: 'TransportChatwork resource updated',
  })
  .input(
    type({
      id: type('string'),
      chatworkApiToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The API token for the Chatwork service. Stored in encrypted format.'),
      chatworkRoomId: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The room ID for the Chatwork service.'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportChatworkGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportChatworkId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-chatwork/{id}',
    tags: ['TransportChatwork'],
    summary: 'Removes the TransportChatwork resource.',
    description: 'Removes the TransportChatwork resource.',
    successStatus: 204,
    successDescription: 'TransportChatwork resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportClickSend = os
  .route({
    method: 'GET',
    path: '/api/transport-click-send',
    tags: ['TransportClickSend'],
    summary: 'Retrieves the collection of TransportClickSend resources.',
    description: 'Retrieves the collection of TransportClickSend resources.',
    successDescription: 'TransportClickSend collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportClickSendGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportClickSend = os
  .route({
    method: 'POST',
    path: '/api/transport-click-send',
    tags: ['TransportClickSend'],
    summary: 'Creates a TransportClickSend resource.',
    description: 'Creates a TransportClickSend resource.',
    successStatus: 201,
    successDescription: 'TransportClickSend resource created',
  })
  .input(TransportClickSendPostSchema)
  .output(TransportClickSendGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportClickSendId = os
  .route({
    method: 'GET',
    path: '/api/transport-click-send/{id}',
    tags: ['TransportClickSend'],
    summary: 'Retrieves a TransportClickSend resource.',
    description: 'Retrieves a TransportClickSend resource.',
    successDescription: 'TransportClickSend resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportClickSendGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportClickSendId = os
  .route({
    method: 'PUT',
    path: '/api/transport-click-send/{id}',
    tags: ['TransportClickSend'],
    summary: 'Replaces the TransportClickSend resource.',
    description: 'Replaces the TransportClickSend resource.',
    successDescription: 'TransportClickSend resource updated',
  })
  .input(
    type({
      id: type('string'),
      clickSendApiKey: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The API key for the ClickSend service. Stored in encrypted format.'),
      clickSendApiUsername: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The API username for the ClickSend service.'),
      'clickSendFrom?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The from value for the ClickSend service.'),
      'clickSendFromEmail?': type(
        type('string.email').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The from email value where replies must be emailed for the ClickSend service.'),
      'clickSendListId?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The recipient list ID value for the ClickSend service.'),
      'clickSendSource?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The source method of sending value for the ClickSend service.'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportClickSendGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportClickSendId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-click-send/{id}',
    tags: ['TransportClickSend'],
    summary: 'Removes the TransportClickSend resource.',
    description: 'Removes the TransportClickSend resource.',
    successStatus: 204,
    successDescription: 'TransportClickSend resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportClickatell = os
  .route({
    method: 'GET',
    path: '/api/transport-clickatell',
    tags: ['TransportClickatell'],
    summary: 'Retrieves the collection of TransportClickatell resources.',
    description: 'Retrieves the collection of TransportClickatell resources.',
    successDescription: 'TransportClickatell collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportClickatellGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportClickatell = os
  .route({
    method: 'POST',
    path: '/api/transport-clickatell',
    tags: ['TransportClickatell'],
    summary: 'Creates a TransportClickatell resource.',
    description: 'Creates a TransportClickatell resource.',
    successStatus: 201,
    successDescription: 'TransportClickatell resource created',
  })
  .input(TransportClickatellPostSchema)
  .output(TransportClickatellGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportClickatellId = os
  .route({
    method: 'GET',
    path: '/api/transport-clickatell/{id}',
    tags: ['TransportClickatell'],
    summary: 'Retrieves a TransportClickatell resource.',
    description: 'Retrieves a TransportClickatell resource.',
    successDescription: 'TransportClickatell resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportClickatellGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportClickatellId = os
  .route({
    method: 'PUT',
    path: '/api/transport-clickatell/{id}',
    tags: ['TransportClickatell'],
    summary: 'Replaces the TransportClickatell resource.',
    description: 'Replaces the TransportClickatell resource.',
    successDescription: 'TransportClickatell resource updated',
  })
  .input(
    type({
      id: type('string'),
      clickatellAccessToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The access token for the Clickatell service. Stored in encrypted format.'),
      clickatellFrom: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The from value for the Clickatell service.'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportClickatellGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportClickatellId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-clickatell/{id}',
    tags: ['TransportClickatell'],
    summary: 'Removes the TransportClickatell resource.',
    description: 'Removes the TransportClickatell resource.',
    successStatus: 204,
    successDescription: 'TransportClickatell resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportContactEveryone = os
  .route({
    method: 'GET',
    path: '/api/transport-contact-everyone',
    tags: ['TransportContactEveryone'],
    summary: 'Retrieves the collection of TransportContactEveryone resources.',
    description: 'Retrieves the collection of TransportContactEveryone resources.',
    successDescription: 'TransportContactEveryone collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportContactEveryoneGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportContactEveryone = os
  .route({
    method: 'POST',
    path: '/api/transport-contact-everyone',
    tags: ['TransportContactEveryone'],
    summary: 'Creates a TransportContactEveryone resource.',
    description: 'Creates a TransportContactEveryone resource.',
    successStatus: 201,
    successDescription: 'TransportContactEveryone resource created',
  })
  .input(TransportContactEveryonePostSchema)
  .output(TransportContactEveryoneGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportContactEveryoneId = os
  .route({
    method: 'GET',
    path: '/api/transport-contact-everyone/{id}',
    tags: ['TransportContactEveryone'],
    summary: 'Retrieves a TransportContactEveryone resource.',
    description: 'Retrieves a TransportContactEveryone resource.',
    successDescription: 'TransportContactEveryone resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportContactEveryoneGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportContactEveryoneId = os
  .route({
    method: 'PUT',
    path: '/api/transport-contact-everyone/{id}',
    tags: ['TransportContactEveryone'],
    summary: 'Replaces the TransportContactEveryone resource.',
    description: 'Replaces the TransportContactEveryone resource.',
    successDescription: 'TransportContactEveryone resource updated',
  })
  .input(
    type({
      id: type('string'),
      'contactEveryoneCategory?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe(
          'The label of the category that will be displayed in the external service event logs of the ContactEveryone service.',
        ),
      'contactEveryoneDiffusionName?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe(
          'The label of the diffusion that will be displayed in the external service event logs of the ContactEveryone service.',
        ),
      contactEveryoneToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The token for the Contact Everyone service. Stored in encrypted format.'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportContactEveryoneGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportContactEveryoneId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-contact-everyone/{id}',
    tags: ['TransportContactEveryone'],
    summary: 'Removes the TransportContactEveryone resource.',
    description: 'Removes the TransportContactEveryone resource.',
    successStatus: 204,
    successDescription: 'TransportContactEveryone resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportDiscord = os
  .route({
    method: 'GET',
    path: '/api/transport-discord',
    tags: ['TransportDiscord'],
    summary: 'Retrieves the collection of TransportDiscord resources.',
    description: 'Retrieves the collection of TransportDiscord resources.',
    successDescription: 'TransportDiscord collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportDiscordGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportDiscord = os
  .route({
    method: 'POST',
    path: '/api/transport-discord',
    tags: ['TransportDiscord'],
    summary: 'Creates a TransportDiscord resource.',
    description: 'Creates a TransportDiscord resource.',
    successStatus: 201,
    successDescription: 'TransportDiscord resource created',
  })
  .input(TransportDiscordPostSchema)
  .output(TransportDiscordGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportDiscordId = os
  .route({
    method: 'GET',
    path: '/api/transport-discord/{id}',
    tags: ['TransportDiscord'],
    summary: 'Retrieves a TransportDiscord resource.',
    description: 'Retrieves a TransportDiscord resource.',
    successDescription: 'TransportDiscord resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportDiscordGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportDiscordId = os
  .route({
    method: 'PUT',
    path: '/api/transport-discord/{id}',
    tags: ['TransportDiscord'],
    summary: 'Replaces the TransportDiscord resource.',
    description: 'Replaces the TransportDiscord resource.',
    successDescription: 'TransportDiscord resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      discordToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The token for the Discord service. Stored in encrypted format.'),
      discordWebhookId: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The webhook ID for the Discord service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportDiscordGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportDiscordId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-discord/{id}',
    tags: ['TransportDiscord'],
    summary: 'Removes the TransportDiscord resource.',
    description: 'Removes the TransportDiscord resource.',
    successStatus: 204,
    successDescription: 'TransportDiscord resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportEmail = os
  .route({
    method: 'GET',
    path: '/api/transport-email',
    tags: ['TransportEmail'],
    summary: 'Retrieves the collection of TransportEmail resources.',
    description: 'Retrieves the collection of TransportEmail resources.',
    successDescription: 'TransportEmail collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportEmailGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportEmail = os
  .route({
    method: 'POST',
    path: '/api/transport-email',
    tags: ['TransportEmail'],
    summary: 'Creates a TransportEmail resource.',
    description: 'Creates a TransportEmail resource.',
    successStatus: 201,
    successDescription: 'TransportEmail resource created',
  })
  .input(TransportEmailPostSchema)
  .output(TransportEmailGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportEmailId = os
  .route({
    method: 'GET',
    path: '/api/transport-email/{id}',
    tags: ['TransportEmail'],
    summary: 'Retrieves a TransportEmail resource.',
    description: 'Retrieves a TransportEmail resource.',
    successDescription: 'TransportEmail resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportEmailGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportEmailId = os
  .route({
    method: 'PUT',
    path: '/api/transport-email/{id}',
    tags: ['TransportEmail'],
    summary: 'Replaces the TransportEmail resource.',
    description: 'Replaces the TransportEmail resource.',
    successDescription: 'TransportEmail resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      emailFromAddress: type(
        type('string.email').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The sender email address for the SMTP Email service.'),
      emailFromName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The sender name for the SMTP Email service.'),
      emailPassword: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The password for the SMTP Email service. Stored in encrypted format.'),
      emailPort: type('number.integer > 0 | null').describe('The port for the SMTP Email service.'),
      emailServer: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The server for the SMTP Email service.'),
      emailUsername: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The username for the SMTP Email service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportEmailGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportEmailId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-email/{id}',
    tags: ['TransportEmail'],
    summary: 'Removes the TransportEmail resource.',
    description: 'Removes the TransportEmail resource.',
    successStatus: 204,
    successDescription: 'TransportEmail resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportEngagespot = os
  .route({
    method: 'GET',
    path: '/api/transport-engagespot',
    tags: ['TransportEngagespot'],
    summary: 'Retrieves the collection of TransportEngagespot resources.',
    description: 'Retrieves the collection of TransportEngagespot resources.',
    successDescription: 'TransportEngagespot collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportEngagespotGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportEngagespot = os
  .route({
    method: 'POST',
    path: '/api/transport-engagespot',
    tags: ['TransportEngagespot'],
    summary: 'Creates a TransportEngagespot resource.',
    description: 'Creates a TransportEngagespot resource.',
    successStatus: 201,
    successDescription: 'TransportEngagespot resource created',
  })
  .input(TransportEngagespotPostSchema)
  .output(TransportEngagespotGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportEngagespotId = os
  .route({
    method: 'GET',
    path: '/api/transport-engagespot/{id}',
    tags: ['TransportEngagespot'],
    summary: 'Retrieves a TransportEngagespot resource.',
    description: 'Retrieves a TransportEngagespot resource.',
    successDescription: 'TransportEngagespot resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportEngagespotGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportEngagespotId = os
  .route({
    method: 'PUT',
    path: '/api/transport-engagespot/{id}',
    tags: ['TransportEngagespot'],
    summary: 'Replaces the TransportEngagespot resource.',
    description: 'Replaces the TransportEngagespot resource.',
    successDescription: 'TransportEngagespot resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      engagespotApiKey: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The API key for the EngageSpot service. Stored in encrypted format.'),
      engagespotCampaignName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The campaign name for the EngageSpot service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportEngagespotGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportEngagespotId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-engagespot/{id}',
    tags: ['TransportEngagespot'],
    summary: 'Removes the TransportEngagespot resource.',
    description: 'Removes the TransportEngagespot resource.',
    successStatus: 204,
    successDescription: 'TransportEngagespot resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportEsendex = os
  .route({
    method: 'GET',
    path: '/api/transport-esendex',
    tags: ['TransportEsendex'],
    summary: 'Retrieves the collection of TransportEsendex resources.',
    description: 'Retrieves the collection of TransportEsendex resources.',
    successDescription: 'TransportEsendex collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportEsendexGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportEsendex = os
  .route({
    method: 'POST',
    path: '/api/transport-esendex',
    tags: ['TransportEsendex'],
    summary: 'Creates a TransportEsendex resource.',
    description: 'Creates a TransportEsendex resource.',
    successStatus: 201,
    successDescription: 'TransportEsendex resource created',
  })
  .input(TransportEsendexPostSchema)
  .output(TransportEsendexGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportEsendexId = os
  .route({
    method: 'GET',
    path: '/api/transport-esendex/{id}',
    tags: ['TransportEsendex'],
    summary: 'Retrieves a TransportEsendex resource.',
    description: 'Retrieves a TransportEsendex resource.',
    successDescription: 'TransportEsendex resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportEsendexGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportEsendexId = os
  .route({
    method: 'PUT',
    path: '/api/transport-esendex/{id}',
    tags: ['TransportEsendex'],
    summary: 'Replaces the TransportEsendex resource.',
    description: 'Replaces the TransportEsendex resource.',
    successDescription: 'TransportEsendex resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      esendexAccountReference: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe(
          'The account reference that the message should be sent from for the Esendex service.',
        ),
      esendexFrom: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe(
          'The alphanumeric originator for the message to appear to originate from for the Esendex service.',
        ),
      esendexPassword: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The API password for the Esendex service. Stored in encrypted format.'),
      esendexUsername: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The account email for the Esendex service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportEsendexGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportEsendexId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-esendex/{id}',
    tags: ['TransportEsendex'],
    summary: 'Removes the TransportEsendex resource.',
    description: 'Removes the TransportEsendex resource.',
    successStatus: 204,
    successDescription: 'TransportEsendex resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportExpo = os
  .route({
    method: 'GET',
    path: '/api/transport-expo',
    tags: ['TransportExpo'],
    summary: 'Retrieves the collection of TransportExpo resources.',
    description: 'Retrieves the collection of TransportExpo resources.',
    successDescription: 'TransportExpo collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportExpoGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportExpo = os
  .route({
    method: 'POST',
    path: '/api/transport-expo',
    tags: ['TransportExpo'],
    summary: 'Creates a TransportExpo resource.',
    description: 'Creates a TransportExpo resource.',
    successStatus: 201,
    successDescription: 'TransportExpo resource created',
  })
  .input(TransportExpoPostSchema)
  .output(TransportExpoGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportExpoId = os
  .route({
    method: 'GET',
    path: '/api/transport-expo/{id}',
    tags: ['TransportExpo'],
    summary: 'Retrieves a TransportExpo resource.',
    description: 'Retrieves a TransportExpo resource.',
    successDescription: 'TransportExpo resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportExpoGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportExpoId = os
  .route({
    method: 'PUT',
    path: '/api/transport-expo/{id}',
    tags: ['TransportExpo'],
    summary: 'Replaces the TransportExpo resource.',
    description: 'Replaces the TransportExpo resource.',
    successDescription: 'TransportExpo resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      expoToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The token for the Expo service. Stored in encrypted format.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportExpoGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportExpoId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-expo/{id}',
    tags: ['TransportExpo'],
    summary: 'Removes the TransportExpo resource.',
    description: 'Removes the TransportExpo resource.',
    successStatus: 204,
    successDescription: 'TransportExpo resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportFirebase = os
  .route({
    method: 'GET',
    path: '/api/transport-firebase',
    tags: ['TransportFirebase'],
    summary: 'Retrieves the collection of TransportFirebase resources.',
    description: 'Retrieves the collection of TransportFirebase resources.',
    successDescription: 'TransportFirebase collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportFirebaseGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportFirebase = os
  .route({
    method: 'POST',
    path: '/api/transport-firebase',
    tags: ['TransportFirebase'],
    summary: 'Creates a TransportFirebase resource.',
    description: 'Creates a TransportFirebase resource.',
    successStatus: 201,
    successDescription: 'TransportFirebase resource created',
  })
  .input(TransportFirebasePostSchema)
  .output(TransportFirebaseGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportFirebaseId = os
  .route({
    method: 'GET',
    path: '/api/transport-firebase/{id}',
    tags: ['TransportFirebase'],
    summary: 'Retrieves a TransportFirebase resource.',
    description: 'Retrieves a TransportFirebase resource.',
    successDescription: 'TransportFirebase resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportFirebaseGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportFirebaseId = os
  .route({
    method: 'PUT',
    path: '/api/transport-firebase/{id}',
    tags: ['TransportFirebase'],
    summary: 'Replaces the TransportFirebase resource.',
    description: 'Replaces the TransportFirebase resource.',
    successDescription: 'TransportFirebase resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      firebasePassword: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The password for the Firebase service. Stored in encrypted format.'),
      firebaseUsername: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The username for the Firebase service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportFirebaseGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportFirebaseId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-firebase/{id}',
    tags: ['TransportFirebase'],
    summary: 'Removes the TransportFirebase resource.',
    description: 'Removes the TransportFirebase resource.',
    successStatus: 204,
    successDescription: 'TransportFirebase resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportFortySixElks = os
  .route({
    method: 'GET',
    path: '/api/transport-forty-six-elks',
    tags: ['TransportFortySixElks'],
    summary: 'Retrieves the collection of TransportFortySixElks resources.',
    description: 'Retrieves the collection of TransportFortySixElks resources.',
    successDescription: 'TransportFortySixElks collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportFortySixElksGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportFortySixElks = os
  .route({
    method: 'POST',
    path: '/api/transport-forty-six-elks',
    tags: ['TransportFortySixElks'],
    summary: 'Creates a TransportFortySixElks resource.',
    description: 'Creates a TransportFortySixElks resource.',
    successStatus: 201,
    successDescription: 'TransportFortySixElks resource created',
  })
  .input(TransportFortySixElksPostSchema)
  .output(TransportFortySixElksGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportFortySixElksId = os
  .route({
    method: 'GET',
    path: '/api/transport-forty-six-elks/{id}',
    tags: ['TransportFortySixElks'],
    summary: 'Retrieves a TransportFortySixElks resource.',
    description: 'Retrieves a TransportFortySixElks resource.',
    successDescription: 'TransportFortySixElks resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportFortySixElksGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportFortySixElksId = os
  .route({
    method: 'PUT',
    path: '/api/transport-forty-six-elks/{id}',
    tags: ['TransportFortySixElks'],
    summary: 'Replaces the TransportFortySixElks resource.',
    description: 'Replaces the TransportFortySixElks resource.',
    successDescription: 'TransportFortySixElks resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      fortySixElksApiPassword: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The API password for the 46elks service. Stored in encrypted format.'),
      fortySixElksApiUsername: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The API username for the 46elks service.'),
      fortySixElksFrom: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe(
          'The alphanumeric originator for the message to appear to originate from for the 46elks service.',
        ),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportFortySixElksGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportFortySixElksId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-forty-six-elks/{id}',
    tags: ['TransportFortySixElks'],
    summary: 'Removes the TransportFortySixElks resource.',
    description: 'Removes the TransportFortySixElks resource.',
    successStatus: 204,
    successDescription: 'TransportFortySixElks resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportFreeMobile = os
  .route({
    method: 'GET',
    path: '/api/transport-free-mobile',
    tags: ['TransportFreeMobile'],
    summary: 'Retrieves the collection of TransportFreeMobile resources.',
    description: 'Retrieves the collection of TransportFreeMobile resources.',
    successDescription: 'TransportFreeMobile collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportFreeMobileGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportFreeMobile = os
  .route({
    method: 'POST',
    path: '/api/transport-free-mobile',
    tags: ['TransportFreeMobile'],
    summary: 'Creates a TransportFreeMobile resource.',
    description: 'Creates a TransportFreeMobile resource.',
    successStatus: 201,
    successDescription: 'TransportFreeMobile resource created',
  })
  .input(TransportFreeMobilePostSchema)
  .output(TransportFreeMobileGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportFreeMobileId = os
  .route({
    method: 'GET',
    path: '/api/transport-free-mobile/{id}',
    tags: ['TransportFreeMobile'],
    summary: 'Retrieves a TransportFreeMobile resource.',
    description: 'Retrieves a TransportFreeMobile resource.',
    successDescription: 'TransportFreeMobile resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportFreeMobileGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportFreeMobileId = os
  .route({
    method: 'PUT',
    path: '/api/transport-free-mobile/{id}',
    tags: ['TransportFreeMobile'],
    summary: 'Replaces the TransportFreeMobile resource.',
    description: 'Replaces the TransportFreeMobile resource.',
    successDescription: 'TransportFreeMobile resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      freeMobileApiKey: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The API key for the Free Mobile service. Stored in encrypted format.'),
      freeMobileLogin: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The login for the Free Mobile service.'),
      freeMobilePhone: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The phone number for the Free Mobile service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportFreeMobileGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportFreeMobileId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-free-mobile/{id}',
    tags: ['TransportFreeMobile'],
    summary: 'Removes the TransportFreeMobile resource.',
    description: 'Removes the TransportFreeMobile resource.',
    successStatus: 204,
    successDescription: 'TransportFreeMobile resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportFreshdesk = os
  .route({
    method: 'GET',
    path: '/api/transport-freshdesk',
    tags: ['TransportFreshdesk'],
    summary: 'Retrieves the collection of TransportFreshdesk resources.',
    description: 'Retrieves the collection of TransportFreshdesk resources.',
    successDescription: 'TransportFreshdesk collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportFreshdeskGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportFreshdesk = os
  .route({
    method: 'POST',
    path: '/api/transport-freshdesk',
    tags: ['TransportFreshdesk'],
    summary: 'Creates a TransportFreshdesk resource.',
    description: 'Creates a TransportFreshdesk resource.',
    successStatus: 201,
    successDescription: 'TransportFreshdesk resource created',
  })
  .input(TransportFreshdeskPostSchema)
  .output(TransportFreshdeskGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportFreshdeskId = os
  .route({
    method: 'GET',
    path: '/api/transport-freshdesk/{id}',
    tags: ['TransportFreshdesk'],
    summary: 'Retrieves a TransportFreshdesk resource.',
    description: 'Retrieves a TransportFreshdesk resource.',
    successDescription: 'TransportFreshdesk resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportFreshdeskGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportFreshdeskId = os
  .route({
    method: 'PUT',
    path: '/api/transport-freshdesk/{id}',
    tags: ['TransportFreshdesk'],
    summary: 'Replaces the TransportFreshdesk resource.',
    description: 'Replaces the TransportFreshdesk resource.',
    successDescription: 'TransportFreshdesk resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      freshdeskApiKey: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The API key for the Freshdesk service. Stored in encrypted format.'),
      freshdeskEmail: type(
        type('string.email').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The requester email address for the Freshdesk service.'),
      freshdeskHost: type(
        type(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ).narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      )
        .or('null')
        .describe('The host name for the Freshdesk service (domain.freshdesk.com).'),
      'freshdeskPriority?': type('string | null').describe(
        'The ticket priority for the Freshdesk service.',
      ),
      'freshdeskType?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The ticket type for the Freshdesk service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportFreshdeskGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportFreshdeskId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-freshdesk/{id}',
    tags: ['TransportFreshdesk'],
    summary: 'Removes the TransportFreshdesk resource.',
    description: 'Removes the TransportFreshdesk resource.',
    successStatus: 204,
    successDescription: 'TransportFreshdesk resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportGatewayApi = os
  .route({
    method: 'GET',
    path: '/api/transport-gateway-api',
    tags: ['TransportGatewayApi'],
    summary: 'Retrieves the collection of TransportGatewayApi resources.',
    description: 'Retrieves the collection of TransportGatewayApi resources.',
    successDescription: 'TransportGatewayApi collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportGatewayApiGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportGatewayApi = os
  .route({
    method: 'POST',
    path: '/api/transport-gateway-api',
    tags: ['TransportGatewayApi'],
    summary: 'Creates a TransportGatewayApi resource.',
    description: 'Creates a TransportGatewayApi resource.',
    successStatus: 201,
    successDescription: 'TransportGatewayApi resource created',
  })
  .input(TransportGatewayApiPostSchema)
  .output(TransportGatewayApiGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportGatewayApiId = os
  .route({
    method: 'GET',
    path: '/api/transport-gateway-api/{id}',
    tags: ['TransportGatewayApi'],
    summary: 'Retrieves a TransportGatewayApi resource.',
    description: 'Retrieves a TransportGatewayApi resource.',
    successDescription: 'TransportGatewayApi resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportGatewayApiGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportGatewayApiId = os
  .route({
    method: 'PUT',
    path: '/api/transport-gateway-api/{id}',
    tags: ['TransportGatewayApi'],
    summary: 'Replaces the TransportGatewayApi resource.',
    description: 'Replaces the TransportGatewayApi resource.',
    successDescription: 'TransportGatewayApi resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      gatewayApiFrom: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The sender name for the Gateway API service.'),
      gatewayApiToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The token for the Gateway API service. Stored in encrypted format.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportGatewayApiGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportGatewayApiId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-gateway-api/{id}',
    tags: ['TransportGatewayApi'],
    summary: 'Removes the TransportGatewayApi resource.',
    description: 'Removes the TransportGatewayApi resource.',
    successStatus: 204,
    successDescription: 'TransportGatewayApi resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportGitter = os
  .route({
    method: 'GET',
    path: '/api/transport-gitter',
    tags: ['TransportGitter'],
    summary: 'Retrieves the collection of TransportGitter resources.',
    description: 'Retrieves the collection of TransportGitter resources.',
    successDescription: 'TransportGitter collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportGitterGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportGitter = os
  .route({
    method: 'POST',
    path: '/api/transport-gitter',
    tags: ['TransportGitter'],
    summary: 'Creates a TransportGitter resource.',
    description: 'Creates a TransportGitter resource.',
    successStatus: 201,
    successDescription: 'TransportGitter resource created',
  })
  .input(TransportGitterPostSchema)
  .output(TransportGitterGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportGitterId = os
  .route({
    method: 'GET',
    path: '/api/transport-gitter/{id}',
    tags: ['TransportGitter'],
    summary: 'Retrieves a TransportGitter resource.',
    description: 'Retrieves a TransportGitter resource.',
    successDescription: 'TransportGitter resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportGitterGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportGitterId = os
  .route({
    method: 'PUT',
    path: '/api/transport-gitter/{id}',
    tags: ['TransportGitter'],
    summary: 'Replaces the TransportGitter resource.',
    description: 'Replaces the TransportGitter resource.',
    successDescription: 'TransportGitter resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      gitterRoomId: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The room ID for the Gitter service.'),
      gitterToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The token for the Gitter service. Stored in encrypted format.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportGitterGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportGitterId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-gitter/{id}',
    tags: ['TransportGitter'],
    summary: 'Removes the TransportGitter resource.',
    description: 'Removes the TransportGitter resource.',
    successStatus: 204,
    successDescription: 'TransportGitter resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportGoogleChat = os
  .route({
    method: 'GET',
    path: '/api/transport-google-chat',
    tags: ['TransportGoogleChat'],
    summary: 'Retrieves the collection of TransportGoogleChat resources.',
    description: 'Retrieves the collection of TransportGoogleChat resources.',
    successDescription: 'TransportGoogleChat collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportGoogleChatGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportGoogleChat = os
  .route({
    method: 'POST',
    path: '/api/transport-google-chat',
    tags: ['TransportGoogleChat'],
    summary: 'Creates a TransportGoogleChat resource.',
    description: 'Creates a TransportGoogleChat resource.',
    successStatus: 201,
    successDescription: 'TransportGoogleChat resource created',
  })
  .input(TransportGoogleChatPostSchema)
  .output(TransportGoogleChatGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportGoogleChatId = os
  .route({
    method: 'GET',
    path: '/api/transport-google-chat/{id}',
    tags: ['TransportGoogleChat'],
    summary: 'Retrieves a TransportGoogleChat resource.',
    description: 'Retrieves a TransportGoogleChat resource.',
    successDescription: 'TransportGoogleChat resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportGoogleChatGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportGoogleChatId = os
  .route({
    method: 'PUT',
    path: '/api/transport-google-chat/{id}',
    tags: ['TransportGoogleChat'],
    summary: 'Replaces the TransportGoogleChat resource.',
    description: 'Replaces the TransportGoogleChat resource.',
    successDescription: 'TransportGoogleChat resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      googleChatAccessKey: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The access key for the Google Chat service.'),
      googleChatAccessToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The access token for the Google Chat service. Stored in encrypted format.'),
      googleChatSpace: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The space name for the Google Chat service.'),
      'googleChatThreadKey?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The optional thread key for the Google Chat service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportGoogleChatGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportGoogleChatId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-google-chat/{id}',
    tags: ['TransportGoogleChat'],
    summary: 'Removes the TransportGoogleChat resource.',
    description: 'Removes the TransportGoogleChat resource.',
    successStatus: 204,
    successDescription: 'TransportGoogleChat resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportGotify = os
  .route({
    method: 'GET',
    path: '/api/transport-gotify',
    tags: ['TransportGotify'],
    summary: 'Retrieves the collection of TransportGotify resources.',
    description: 'Retrieves the collection of TransportGotify resources.',
    successDescription: 'TransportGotify collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportGotifyGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportGotify = os
  .route({
    method: 'POST',
    path: '/api/transport-gotify',
    tags: ['TransportGotify'],
    summary: 'Creates a TransportGotify resource.',
    description: 'Creates a TransportGotify resource.',
    successStatus: 201,
    successDescription: 'TransportGotify resource created',
  })
  .input(TransportGotifyPostSchema)
  .output(TransportGotifyGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportGotifyId = os
  .route({
    method: 'GET',
    path: '/api/transport-gotify/{id}',
    tags: ['TransportGotify'],
    summary: 'Retrieves a TransportGotify resource.',
    description: 'Retrieves a TransportGotify resource.',
    successDescription: 'TransportGotify resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportGotifyGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportGotifyId = os
  .route({
    method: 'PUT',
    path: '/api/transport-gotify/{id}',
    tags: ['TransportGotify'],
    summary: 'Replaces the TransportGotify resource.',
    description: 'Replaces the TransportGotify resource.',
    successDescription: 'TransportGotify resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      gotifyApiUrl: type(
        type('string.url').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe(
          'The API URL name for the Gotify service (https://example.com) - (do not include the path /message/createMessage).',
        ),
      gotifyAppToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The app token for the Gotify service. Stored in encrypted format.'),
      'gotifyPriority?': type('string | null').describe('The priority for the Gotify service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportGotifyGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportGotifyId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-gotify/{id}',
    tags: ['TransportGotify'],
    summary: 'Removes the TransportGotify resource.',
    description: 'Removes the TransportGotify resource.',
    successStatus: 204,
    successDescription: 'TransportGotify resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportHelpScout = os
  .route({
    method: 'GET',
    path: '/api/transport-help-scout',
    tags: ['TransportHelpScout'],
    summary: 'Retrieves the collection of TransportHelpScout resources.',
    description: 'Retrieves the collection of TransportHelpScout resources.',
    successDescription: 'TransportHelpScout collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportHelpScoutGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportHelpScout = os
  .route({
    method: 'POST',
    path: '/api/transport-help-scout',
    tags: ['TransportHelpScout'],
    summary: 'Creates a TransportHelpScout resource.',
    description: 'Creates a TransportHelpScout resource.',
    successStatus: 201,
    successDescription: 'TransportHelpScout resource created',
  })
  .input(TransportHelpScoutPostSchema)
  .output(TransportHelpScoutGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportHelpScoutId = os
  .route({
    method: 'GET',
    path: '/api/transport-help-scout/{id}',
    tags: ['TransportHelpScout'],
    summary: 'Retrieves a TransportHelpScout resource.',
    description: 'Retrieves a TransportHelpScout resource.',
    successDescription: 'TransportHelpScout resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportHelpScoutGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportHelpScoutId = os
  .route({
    method: 'PUT',
    path: '/api/transport-help-scout/{id}',
    tags: ['TransportHelpScout'],
    summary: 'Replaces the TransportHelpScout resource.',
    description: 'Replaces the TransportHelpScout resource.',
    successDescription: 'TransportHelpScout resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      helpScoutCustomerEmail: type(
        type('string.email').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The requester customer email address for the HelpScout service.'),
      'helpScoutMailboxId?': type('number.integer > 0 | null').describe(
        'The mailbox ID for the HelpScout service.',
      ),
      helpScoutOauthToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The OAuth token for the HelpScout service. Stored in encrypted format.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportHelpScoutGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportHelpScoutId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-help-scout/{id}',
    tags: ['TransportHelpScout'],
    summary: 'Removes the TransportHelpScout resource.',
    description: 'Removes the TransportHelpScout resource.',
    successStatus: 204,
    successDescription: 'TransportHelpScout resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportInfobip = os
  .route({
    method: 'GET',
    path: '/api/transport-infobip',
    tags: ['TransportInfobip'],
    summary: 'Retrieves the collection of TransportInfobip resources.',
    description: 'Retrieves the collection of TransportInfobip resources.',
    successDescription: 'TransportInfobip collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportInfobipGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportInfobip = os
  .route({
    method: 'POST',
    path: '/api/transport-infobip',
    tags: ['TransportInfobip'],
    summary: 'Creates a TransportInfobip resource.',
    description: 'Creates a TransportInfobip resource.',
    successStatus: 201,
    successDescription: 'TransportInfobip resource created',
  })
  .input(TransportInfobipPostSchema)
  .output(TransportInfobipGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportInfobipId = os
  .route({
    method: 'GET',
    path: '/api/transport-infobip/{id}',
    tags: ['TransportInfobip'],
    summary: 'Retrieves a TransportInfobip resource.',
    description: 'Retrieves a TransportInfobip resource.',
    successDescription: 'TransportInfobip resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportInfobipGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportInfobipId = os
  .route({
    method: 'PUT',
    path: '/api/transport-infobip/{id}',
    tags: ['TransportInfobip'],
    summary: 'Replaces the TransportInfobip resource.',
    description: 'Replaces the TransportInfobip resource.',
    successDescription: 'TransportInfobip resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      infobipAuthToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The auth token for the Infobip service. Stored in encrypted format.'),
      infobipFrom: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The sender value for the Infobip service.'),
      infobipHost: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The host for the Infobip service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportInfobipGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportInfobipId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-infobip/{id}',
    tags: ['TransportInfobip'],
    summary: 'Removes the TransportInfobip resource.',
    description: 'Removes the TransportInfobip resource.',
    successStatus: 204,
    successDescription: 'TransportInfobip resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportIqsms = os
  .route({
    method: 'GET',
    path: '/api/transport-iqsms',
    tags: ['TransportIqsms'],
    summary: 'Retrieves the collection of TransportIqsms resources.',
    description: 'Retrieves the collection of TransportIqsms resources.',
    successDescription: 'TransportIqsms collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportIqsmsGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportIqsms = os
  .route({
    method: 'POST',
    path: '/api/transport-iqsms',
    tags: ['TransportIqsms'],
    summary: 'Creates a TransportIqsms resource.',
    description: 'Creates a TransportIqsms resource.',
    successStatus: 201,
    successDescription: 'TransportIqsms resource created',
  })
  .input(TransportIqsmsPostSchema)
  .output(TransportIqsmsGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportIqsmsId = os
  .route({
    method: 'GET',
    path: '/api/transport-iqsms/{id}',
    tags: ['TransportIqsms'],
    summary: 'Retrieves a TransportIqsms resource.',
    description: 'Retrieves a TransportIqsms resource.',
    successDescription: 'TransportIqsms resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportIqsmsGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportIqsmsId = os
  .route({
    method: 'PUT',
    path: '/api/transport-iqsms/{id}',
    tags: ['TransportIqsms'],
    summary: 'Replaces the TransportIqsms resource.',
    description: 'Replaces the TransportIqsms resource.',
    successDescription: 'TransportIqsms resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      iqsmsFrom: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The sender value for the Iqsms service.'),
      iqsmsLogin: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The login for the Iqsms service.'),
      iqsmsPassword: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The password for the Iqsms service. Stored in encrypted format.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportIqsmsGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportIqsmsId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-iqsms/{id}',
    tags: ['TransportIqsms'],
    summary: 'Removes the TransportIqsms resource.',
    description: 'Removes the TransportIqsms resource.',
    successStatus: 204,
    successDescription: 'TransportIqsms resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportKazInfoTeh = os
  .route({
    method: 'GET',
    path: '/api/transport-kaz-info-teh',
    tags: ['TransportKazInfoTeh'],
    summary: 'Retrieves the collection of TransportKazInfoTeh resources.',
    description: 'Retrieves the collection of TransportKazInfoTeh resources.',
    successDescription: 'TransportKazInfoTeh collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportKazInfoTehGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportKazInfoTeh = os
  .route({
    method: 'POST',
    path: '/api/transport-kaz-info-teh',
    tags: ['TransportKazInfoTeh'],
    summary: 'Creates a TransportKazInfoTeh resource.',
    description: 'Creates a TransportKazInfoTeh resource.',
    successStatus: 201,
    successDescription: 'TransportKazInfoTeh resource created',
  })
  .input(TransportKazInfoTehPostSchema)
  .output(TransportKazInfoTehGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportKazInfoTehId = os
  .route({
    method: 'GET',
    path: '/api/transport-kaz-info-teh/{id}',
    tags: ['TransportKazInfoTeh'],
    summary: 'Retrieves a TransportKazInfoTeh resource.',
    description: 'Retrieves a TransportKazInfoTeh resource.',
    successDescription: 'TransportKazInfoTeh resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportKazInfoTehGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportKazInfoTehId = os
  .route({
    method: 'PUT',
    path: '/api/transport-kaz-info-teh/{id}',
    tags: ['TransportKazInfoTeh'],
    summary: 'Replaces the TransportKazInfoTeh resource.',
    description: 'Replaces the TransportKazInfoTeh resource.',
    successDescription: 'TransportKazInfoTeh resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      kazInfoTehFrom: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The from value for the KazInfoTeh service.'),
      kazInfoTehPassword: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The password for the KazInfoTeh service. Stored in encrypted format.'),
      kazInfoTehUsername: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The username for the KazInfoTeh service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportKazInfoTehGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportKazInfoTehId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-kaz-info-teh/{id}',
    tags: ['TransportKazInfoTeh'],
    summary: 'Removes the TransportKazInfoTeh resource.',
    description: 'Removes the TransportKazInfoTeh resource.',
    successStatus: 204,
    successDescription: 'TransportKazInfoTeh resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportLightSms = os
  .route({
    method: 'GET',
    path: '/api/transport-light-sms',
    tags: ['TransportLightSms'],
    summary: 'Retrieves the collection of TransportLightSms resources.',
    description: 'Retrieves the collection of TransportLightSms resources.',
    successDescription: 'TransportLightSms collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportLightSmsGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportLightSms = os
  .route({
    method: 'POST',
    path: '/api/transport-light-sms',
    tags: ['TransportLightSms'],
    summary: 'Creates a TransportLightSms resource.',
    description: 'Creates a TransportLightSms resource.',
    successStatus: 201,
    successDescription: 'TransportLightSms resource created',
  })
  .input(TransportLightSmsPostSchema)
  .output(TransportLightSmsGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportLightSmsId = os
  .route({
    method: 'GET',
    path: '/api/transport-light-sms/{id}',
    tags: ['TransportLightSms'],
    summary: 'Retrieves a TransportLightSms resource.',
    description: 'Retrieves a TransportLightSms resource.',
    successDescription: 'TransportLightSms resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportLightSmsGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportLightSmsId = os
  .route({
    method: 'PUT',
    path: '/api/transport-light-sms/{id}',
    tags: ['TransportLightSms'],
    summary: 'Replaces the TransportLightSms resource.',
    description: 'Replaces the TransportLightSms resource.',
    successDescription: 'TransportLightSms resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      lightSmsLogin: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The login for the LightSMS service.'),
      lightSmsPhone: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The sender phone number for the LightSMS service.'),
      lightSmsToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The token for the LightSMS service. Stored in encrypted format.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportLightSmsGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportLightSmsId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-light-sms/{id}',
    tags: ['TransportLightSms'],
    summary: 'Removes the TransportLightSms resource.',
    description: 'Removes the TransportLightSms resource.',
    successStatus: 204,
    successDescription: 'TransportLightSms resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportLineNotify = os
  .route({
    method: 'GET',
    path: '/api/transport-line-notify',
    tags: ['TransportLineNotify'],
    summary: 'Retrieves the collection of TransportLineNotify resources.',
    description: 'Retrieves the collection of TransportLineNotify resources.',
    successDescription: 'TransportLineNotify collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportLineNotifyGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportLineNotify = os
  .route({
    method: 'POST',
    path: '/api/transport-line-notify',
    tags: ['TransportLineNotify'],
    summary: 'Creates a TransportLineNotify resource.',
    description: 'Creates a TransportLineNotify resource.',
    successStatus: 201,
    successDescription: 'TransportLineNotify resource created',
  })
  .input(TransportLineNotifyPostSchema)
  .output(TransportLineNotifyGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportLineNotifyId = os
  .route({
    method: 'GET',
    path: '/api/transport-line-notify/{id}',
    tags: ['TransportLineNotify'],
    summary: 'Retrieves a TransportLineNotify resource.',
    description: 'Retrieves a TransportLineNotify resource.',
    successDescription: 'TransportLineNotify resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportLineNotifyGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportLineNotifyId = os
  .route({
    method: 'PUT',
    path: '/api/transport-line-notify/{id}',
    tags: ['TransportLineNotify'],
    summary: 'Replaces the TransportLineNotify resource.',
    description: 'Replaces the TransportLineNotify resource.',
    successDescription: 'TransportLineNotify resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      lineNotifyAccessToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The access token for the LINE Notify service. Stored in encrypted format.'),
      'lineNotifyStickerId?': type('string | null').describe(
        'The sticker ID value for the LINE Notify service.',
      ),
      'lineNotifyStickerPackageId?': type('string | null').describe(
        'The sticker package ID value for the LINE Notify service.',
      ),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportLineNotifyGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportLineNotifyId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-line-notify/{id}',
    tags: ['TransportLineNotify'],
    summary: 'Removes the TransportLineNotify resource.',
    description: 'Removes the TransportLineNotify resource.',
    successStatus: 204,
    successDescription: 'TransportLineNotify resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportLinkedIn = os
  .route({
    method: 'GET',
    path: '/api/transport-linked-in',
    tags: ['TransportLinkedIn'],
    summary: 'Retrieves the collection of TransportLinkedIn resources.',
    description: 'Retrieves the collection of TransportLinkedIn resources.',
    successDescription: 'TransportLinkedIn collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportLinkedInGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportLinkedIn = os
  .route({
    method: 'POST',
    path: '/api/transport-linked-in',
    tags: ['TransportLinkedIn'],
    summary: 'Creates a TransportLinkedIn resource.',
    description: 'Creates a TransportLinkedIn resource.',
    successStatus: 201,
    successDescription: 'TransportLinkedIn resource created',
  })
  .input(TransportLinkedInPostSchema)
  .output(TransportLinkedInGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportLinkedInId = os
  .route({
    method: 'GET',
    path: '/api/transport-linked-in/{id}',
    tags: ['TransportLinkedIn'],
    summary: 'Retrieves a TransportLinkedIn resource.',
    description: 'Retrieves a TransportLinkedIn resource.',
    successDescription: 'TransportLinkedIn resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportLinkedInGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportLinkedInId = os
  .route({
    method: 'PUT',
    path: '/api/transport-linked-in/{id}',
    tags: ['TransportLinkedIn'],
    summary: 'Replaces the TransportLinkedIn resource.',
    description: 'Replaces the TransportLinkedIn resource.',
    successDescription: 'TransportLinkedIn resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      linkedInToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The access token for the LinkedIn service. Stored in encrypted format.'),
      linkedInUserId: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The user ID for the LinkedIn service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportLinkedInGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportLinkedInId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-linked-in/{id}',
    tags: ['TransportLinkedIn'],
    summary: 'Removes the TransportLinkedIn resource.',
    description: 'Removes the TransportLinkedIn resource.',
    successStatus: 204,
    successDescription: 'TransportLinkedIn resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportMailjet = os
  .route({
    method: 'GET',
    path: '/api/transport-mailjet',
    tags: ['TransportMailjet'],
    summary: 'Retrieves the collection of TransportMailjet resources.',
    description: 'Retrieves the collection of TransportMailjet resources.',
    successDescription: 'TransportMailjet collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportMailjetGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportMailjet = os
  .route({
    method: 'POST',
    path: '/api/transport-mailjet',
    tags: ['TransportMailjet'],
    summary: 'Creates a TransportMailjet resource.',
    description: 'Creates a TransportMailjet resource.',
    successStatus: 201,
    successDescription: 'TransportMailjet resource created',
  })
  .input(TransportMailjetPostSchema)
  .output(TransportMailjetGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportMailjetId = os
  .route({
    method: 'GET',
    path: '/api/transport-mailjet/{id}',
    tags: ['TransportMailjet'],
    summary: 'Retrieves a TransportMailjet resource.',
    description: 'Retrieves a TransportMailjet resource.',
    successDescription: 'TransportMailjet resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportMailjetGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportMailjetId = os
  .route({
    method: 'PUT',
    path: '/api/transport-mailjet/{id}',
    tags: ['TransportMailjet'],
    summary: 'Replaces the TransportMailjet resource.',
    description: 'Replaces the TransportMailjet resource.',
    successDescription: 'TransportMailjet resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      mailjetFrom: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The alphanumeric sender ID for the MailJet service.'),
      mailjetToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The SMS auth token for the MailJet service. Stored in encrypted format.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportMailjetGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportMailjetId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-mailjet/{id}',
    tags: ['TransportMailjet'],
    summary: 'Removes the TransportMailjet resource.',
    description: 'Removes the TransportMailjet resource.',
    successStatus: 204,
    successDescription: 'TransportMailjet resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportMastodon = os
  .route({
    method: 'GET',
    path: '/api/transport-mastodon',
    tags: ['TransportMastodon'],
    summary: 'Retrieves the collection of TransportMastodon resources.',
    description: 'Retrieves the collection of TransportMastodon resources.',
    successDescription: 'TransportMastodon collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportMastodonGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportMastodon = os
  .route({
    method: 'POST',
    path: '/api/transport-mastodon',
    tags: ['TransportMastodon'],
    summary: 'Creates a TransportMastodon resource.',
    description: 'Creates a TransportMastodon resource.',
    successStatus: 201,
    successDescription: 'TransportMastodon resource created',
  })
  .input(TransportMastodonPostSchema)
  .output(TransportMastodonGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportMastodonId = os
  .route({
    method: 'GET',
    path: '/api/transport-mastodon/{id}',
    tags: ['TransportMastodon'],
    summary: 'Retrieves a TransportMastodon resource.',
    description: 'Retrieves a TransportMastodon resource.',
    successDescription: 'TransportMastodon resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportMastodonGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportMastodonId = os
  .route({
    method: 'PUT',
    path: '/api/transport-mastodon/{id}',
    tags: ['TransportMastodon'],
    summary: 'Replaces the TransportMastodon resource.',
    description: 'Replaces the TransportMastodon resource.',
    successDescription: 'TransportMastodon resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      mastodonAccessToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The access token for the Mastodon service. Stored in encrypted format.'),
      mastodonHost: type(
        type(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      )
        .or('null')
        .describe('The host name for the Mastodon service (omit the "https://" part).'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportMastodonGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportMastodonId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-mastodon/{id}',
    tags: ['TransportMastodon'],
    summary: 'Removes the TransportMastodon resource.',
    description: 'Removes the TransportMastodon resource.',
    successStatus: 204,
    successDescription: 'TransportMastodon resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportMattermost = os
  .route({
    method: 'GET',
    path: '/api/transport-mattermost',
    tags: ['TransportMattermost'],
    summary: 'Retrieves the collection of TransportMattermost resources.',
    description: 'Retrieves the collection of TransportMattermost resources.',
    successDescription: 'TransportMattermost collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportMattermostGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportMattermost = os
  .route({
    method: 'POST',
    path: '/api/transport-mattermost',
    tags: ['TransportMattermost'],
    summary: 'Creates a TransportMattermost resource.',
    description: 'Creates a TransportMattermost resource.',
    successStatus: 201,
    successDescription: 'TransportMattermost resource created',
  })
  .input(TransportMattermostPostSchema)
  .output(TransportMattermostGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportMattermostId = os
  .route({
    method: 'GET',
    path: '/api/transport-mattermost/{id}',
    tags: ['TransportMattermost'],
    summary: 'Retrieves a TransportMattermost resource.',
    description: 'Retrieves a TransportMattermost resource.',
    successDescription: 'TransportMattermost resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportMattermostGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportMattermostId = os
  .route({
    method: 'PUT',
    path: '/api/transport-mattermost/{id}',
    tags: ['TransportMattermost'],
    summary: 'Replaces the TransportMattermost resource.',
    description: 'Replaces the TransportMattermost resource.',
    successDescription: 'TransportMattermost resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      mattermostAccessToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The access token for the Mattermost service. Stored in encrypted format.'),
      mattermostChannel: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The default channel ID for the Mattermost service.'),
      mattermostHost: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The host for the Mattermost service.'),
      'mattermostPath?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The optional path for the Mattermost service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportMattermostGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportMattermostId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-mattermost/{id}',
    tags: ['TransportMattermost'],
    summary: 'Removes the TransportMattermost resource.',
    description: 'Removes the TransportMattermost resource.',
    successStatus: 204,
    successDescription: 'TransportMattermost resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportMercure = os
  .route({
    method: 'GET',
    path: '/api/transport-mercure',
    tags: ['TransportMercure'],
    summary: 'Retrieves the collection of TransportMercure resources.',
    description: 'Retrieves the collection of TransportMercure resources.',
    successDescription: 'TransportMercure collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportMercureGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportMercure = os
  .route({
    method: 'POST',
    path: '/api/transport-mercure',
    tags: ['TransportMercure'],
    summary: 'Creates a TransportMercure resource.',
    description: 'Creates a TransportMercure resource.',
    successStatus: 201,
    successDescription: 'TransportMercure resource created',
  })
  .input(TransportMercurePostSchema)
  .output(TransportMercureGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportMercureId = os
  .route({
    method: 'GET',
    path: '/api/transport-mercure/{id}',
    tags: ['TransportMercure'],
    summary: 'Retrieves a TransportMercure resource.',
    description: 'Retrieves a TransportMercure resource.',
    successDescription: 'TransportMercure resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportMercureGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportMercureId = os
  .route({
    method: 'PUT',
    path: '/api/transport-mercure/{id}',
    tags: ['TransportMercure'],
    summary: 'Replaces the TransportMercure resource.',
    description: 'Replaces the TransportMercure resource.',
    successDescription: 'TransportMercure resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      mercureHubJwtToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The JWT token for the hub for the Mercure service. Stored in encrypted format.'),
      'mercureHubUrl?': type(
        type('string.url').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The URL for the hub for the Mercure service.'),
      'mercureTopic?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The optional topic for the Mercure service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportMercureGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportMercureId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-mercure/{id}',
    tags: ['TransportMercure'],
    summary: 'Removes the TransportMercure resource.',
    description: 'Removes the TransportMercure resource.',
    successStatus: 204,
    successDescription: 'TransportMercure resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportMessageBird = os
  .route({
    method: 'GET',
    path: '/api/transport-message-bird',
    tags: ['TransportMessageBird'],
    summary: 'Retrieves the collection of TransportMessageBird resources.',
    description: 'Retrieves the collection of TransportMessageBird resources.',
    successDescription: 'TransportMessageBird collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportMessageBirdGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportMessageBird = os
  .route({
    method: 'POST',
    path: '/api/transport-message-bird',
    tags: ['TransportMessageBird'],
    summary: 'Creates a TransportMessageBird resource.',
    description: 'Creates a TransportMessageBird resource.',
    successStatus: 201,
    successDescription: 'TransportMessageBird resource created',
  })
  .input(TransportMessageBirdPostSchema)
  .output(TransportMessageBirdGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportMessageBirdId = os
  .route({
    method: 'GET',
    path: '/api/transport-message-bird/{id}',
    tags: ['TransportMessageBird'],
    summary: 'Retrieves a TransportMessageBird resource.',
    description: 'Retrieves a TransportMessageBird resource.',
    successDescription: 'TransportMessageBird resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportMessageBirdGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportMessageBirdId = os
  .route({
    method: 'PUT',
    path: '/api/transport-message-bird/{id}',
    tags: ['TransportMessageBird'],
    summary: 'Replaces the TransportMessageBird resource.',
    description: 'Replaces the TransportMessageBird resource.',
    successDescription: 'TransportMessageBird resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      messageBirdFrom: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The sender value for the MessageBird service.'),
      messageBirdToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The token for the MessageBird service. Stored in encrypted format.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportMessageBirdGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportMessageBirdId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-message-bird/{id}',
    tags: ['TransportMessageBird'],
    summary: 'Removes the TransportMessageBird resource.',
    description: 'Removes the TransportMessageBird resource.',
    successStatus: 204,
    successDescription: 'TransportMessageBird resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportMessageMedia = os
  .route({
    method: 'GET',
    path: '/api/transport-message-media',
    tags: ['TransportMessageMedia'],
    summary: 'Retrieves the collection of TransportMessageMedia resources.',
    description: 'Retrieves the collection of TransportMessageMedia resources.',
    successDescription: 'TransportMessageMedia collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportMessageMediaGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportMessageMedia = os
  .route({
    method: 'POST',
    path: '/api/transport-message-media',
    tags: ['TransportMessageMedia'],
    summary: 'Creates a TransportMessageMedia resource.',
    description: 'Creates a TransportMessageMedia resource.',
    successStatus: 201,
    successDescription: 'TransportMessageMedia resource created',
  })
  .input(TransportMessageMediaPostSchema)
  .output(TransportMessageMediaGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportMessageMediaId = os
  .route({
    method: 'GET',
    path: '/api/transport-message-media/{id}',
    tags: ['TransportMessageMedia'],
    summary: 'Retrieves a TransportMessageMedia resource.',
    description: 'Retrieves a TransportMessageMedia resource.',
    successDescription: 'TransportMessageMedia resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportMessageMediaGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportMessageMediaId = os
  .route({
    method: 'PUT',
    path: '/api/transport-message-media/{id}',
    tags: ['TransportMessageMedia'],
    summary: 'Replaces the TransportMessageMedia resource.',
    description: 'Replaces the TransportMessageMedia resource.',
    successDescription: 'TransportMessageMedia resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      messageMediaApiKey: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The API key for the MessageMedia service.'),
      messageMediaApiSecret: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The API secret for the MessageMedia service. Stored in encrypted format.'),
      'messageMediaFrom?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The optional registered sender ID for the MessageMedia service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportMessageMediaGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportMessageMediaId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-message-media/{id}',
    tags: ['TransportMessageMedia'],
    summary: 'Removes the TransportMessageMedia resource.',
    description: 'Removes the TransportMessageMedia resource.',
    successStatus: 204,
    successDescription: 'TransportMessageMedia resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportMicrosoftTeams = os
  .route({
    method: 'GET',
    path: '/api/transport-microsoft-teams',
    tags: ['TransportMicrosoftTeams'],
    summary: 'Retrieves the collection of TransportMicrosoftTeams resources.',
    description: 'Retrieves the collection of TransportMicrosoftTeams resources.',
    successDescription: 'TransportMicrosoftTeams collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportMicrosoftTeamsGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportMicrosoftTeams = os
  .route({
    method: 'POST',
    path: '/api/transport-microsoft-teams',
    tags: ['TransportMicrosoftTeams'],
    summary: 'Creates a TransportMicrosoftTeams resource.',
    description: 'Creates a TransportMicrosoftTeams resource.',
    successStatus: 201,
    successDescription: 'TransportMicrosoftTeams resource created',
  })
  .input(TransportMicrosoftTeamsPostSchema)
  .output(TransportMicrosoftTeamsGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportMicrosoftTeamsId = os
  .route({
    method: 'GET',
    path: '/api/transport-microsoft-teams/{id}',
    tags: ['TransportMicrosoftTeams'],
    summary: 'Retrieves a TransportMicrosoftTeams resource.',
    description: 'Retrieves a TransportMicrosoftTeams resource.',
    successDescription: 'TransportMicrosoftTeams resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportMicrosoftTeamsGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportMicrosoftTeamsId = os
  .route({
    method: 'PUT',
    path: '/api/transport-microsoft-teams/{id}',
    tags: ['TransportMicrosoftTeams'],
    summary: 'Replaces the TransportMicrosoftTeams resource.',
    description: 'Replaces the TransportMicrosoftTeams resource.',
    successDescription: 'TransportMicrosoftTeams resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      microsoftTeamsPath: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe(
          "The path (has the following format: 'webhookb2/{uuid}@{uuid}/IncomingWebhook/{id}/{uuid}') for the Microsoft Teams service. Stored in encrypted format.",
        ),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportMicrosoftTeamsGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportMicrosoftTeamsId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-microsoft-teams/{id}',
    tags: ['TransportMicrosoftTeams'],
    summary: 'Removes the TransportMicrosoftTeams resource.',
    description: 'Removes the TransportMicrosoftTeams resource.',
    successStatus: 204,
    successDescription: 'TransportMicrosoftTeams resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportMobyt = os
  .route({
    method: 'GET',
    path: '/api/transport-mobyt',
    tags: ['TransportMobyt'],
    summary: 'Retrieves the collection of TransportMobyt resources.',
    description: 'Retrieves the collection of TransportMobyt resources.',
    successDescription: 'TransportMobyt collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportMobytGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportMobyt = os
  .route({
    method: 'POST',
    path: '/api/transport-mobyt',
    tags: ['TransportMobyt'],
    summary: 'Creates a TransportMobyt resource.',
    description: 'Creates a TransportMobyt resource.',
    successStatus: 201,
    successDescription: 'TransportMobyt resource created',
  })
  .input(TransportMobytPostSchema)
  .output(TransportMobytGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportMobytId = os
  .route({
    method: 'GET',
    path: '/api/transport-mobyt/{id}',
    tags: ['TransportMobyt'],
    summary: 'Retrieves a TransportMobyt resource.',
    description: 'Retrieves a TransportMobyt resource.',
    successDescription: 'TransportMobyt resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportMobytGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportMobytId = os
  .route({
    method: 'PUT',
    path: '/api/transport-mobyt/{id}',
    tags: ['TransportMobyt'],
    summary: 'Replaces the TransportMobyt resource.',
    description: 'Replaces the TransportMobyt resource.',
    successDescription: 'TransportMobyt resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      mobytAccessToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The access token for the Mobyt service. Stored in encrypted format.'),
      mobytFrom: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The sender for the Mobyt service.'),
      mobytTypeQuality: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe(
          "The quality of your message: 'N' for high, 'L' for medium, 'LL' for low, for the Mobyt service.",
        ),
      mobytUserKey: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The user key for the Mobyt service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportMobytGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportMobytId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-mobyt/{id}',
    tags: ['TransportMobyt'],
    summary: 'Removes the TransportMobyt resource.',
    description: 'Removes the TransportMobyt resource.',
    successStatus: 204,
    successDescription: 'TransportMobyt resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportOctopush = os
  .route({
    method: 'GET',
    path: '/api/transport-octopush',
    tags: ['TransportOctopush'],
    summary: 'Retrieves the collection of TransportOctopush resources.',
    description: 'Retrieves the collection of TransportOctopush resources.',
    successDescription: 'TransportOctopush collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportOctopushGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportOctopush = os
  .route({
    method: 'POST',
    path: '/api/transport-octopush',
    tags: ['TransportOctopush'],
    summary: 'Creates a TransportOctopush resource.',
    description: 'Creates a TransportOctopush resource.',
    successStatus: 201,
    successDescription: 'TransportOctopush resource created',
  })
  .input(TransportOctopushPostSchema)
  .output(TransportOctopushGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportOctopushId = os
  .route({
    method: 'GET',
    path: '/api/transport-octopush/{id}',
    tags: ['TransportOctopush'],
    summary: 'Retrieves a TransportOctopush resource.',
    description: 'Retrieves a TransportOctopush resource.',
    successDescription: 'TransportOctopush resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportOctopushGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportOctopushId = os
  .route({
    method: 'PUT',
    path: '/api/transport-octopush/{id}',
    tags: ['TransportOctopush'],
    summary: 'Replaces the TransportOctopush resource.',
    description: 'Replaces the TransportOctopush resource.',
    successDescription: 'TransportOctopush resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      octopushApiKey: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The API key for the Octopush service. Stored in encrypted format.'),
      octopushFrom: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The sender value for the Octopush service.'),
      octopushType: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe(
          "The SMS type ('XXX' = SMS LowCost; 'FR' = SMS Premium; 'WWW' = SMS World) for the Octopush service.",
        ),
      octopushUserLogin: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The user login (email) for the Octopush service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportOctopushGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportOctopushId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-octopush/{id}',
    tags: ['TransportOctopush'],
    summary: 'Removes the TransportOctopush resource.',
    description: 'Removes the TransportOctopush resource.',
    successStatus: 204,
    successDescription: 'TransportOctopush resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportOneSignal = os
  .route({
    method: 'GET',
    path: '/api/transport-one-signal',
    tags: ['TransportOneSignal'],
    summary: 'Retrieves the collection of TransportOneSignal resources.',
    description: 'Retrieves the collection of TransportOneSignal resources.',
    successDescription: 'TransportOneSignal collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportOneSignalGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportOneSignal = os
  .route({
    method: 'POST',
    path: '/api/transport-one-signal',
    tags: ['TransportOneSignal'],
    summary: 'Creates a TransportOneSignal resource.',
    description: 'Creates a TransportOneSignal resource.',
    successStatus: 201,
    successDescription: 'TransportOneSignal resource created',
  })
  .input(TransportOneSignalPostSchema)
  .output(TransportOneSignalGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportOneSignalId = os
  .route({
    method: 'GET',
    path: '/api/transport-one-signal/{id}',
    tags: ['TransportOneSignal'],
    summary: 'Retrieves a TransportOneSignal resource.',
    description: 'Retrieves a TransportOneSignal resource.',
    successDescription: 'TransportOneSignal resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportOneSignalGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportOneSignalId = os
  .route({
    method: 'PUT',
    path: '/api/transport-one-signal/{id}',
    tags: ['TransportOneSignal'],
    summary: 'Replaces the TransportOneSignal resource.',
    description: 'Replaces the TransportOneSignal resource.',
    successDescription: 'TransportOneSignal resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      oneSignalApiKey: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The API (auth) key for the One Signal service. Stored in encrypted format.'),
      oneSignalAppId: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The App ID for the One Signal service.'),
      'oneSignalDefaultRecipientId?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The optional default recipient ID for the One Signal service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportOneSignalGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportOneSignalId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-one-signal/{id}',
    tags: ['TransportOneSignal'],
    summary: 'Removes the TransportOneSignal resource.',
    description: 'Removes the TransportOneSignal resource.',
    successStatus: 204,
    successDescription: 'TransportOneSignal resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportOpsgenie = os
  .route({
    method: 'GET',
    path: '/api/transport-opsgenie',
    tags: ['TransportOpsgenie'],
    summary: 'Retrieves the collection of TransportOpsgenie resources.',
    description: 'Retrieves the collection of TransportOpsgenie resources.',
    successDescription: 'TransportOpsgenie collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportOpsgenieGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportOpsgenie = os
  .route({
    method: 'POST',
    path: '/api/transport-opsgenie',
    tags: ['TransportOpsgenie'],
    summary: 'Creates a TransportOpsgenie resource.',
    description: 'Creates a TransportOpsgenie resource.',
    successStatus: 201,
    successDescription: 'TransportOpsgenie resource created',
  })
  .input(TransportOpsgeniePostSchema)
  .output(TransportOpsgenieGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportOpsgenieId = os
  .route({
    method: 'GET',
    path: '/api/transport-opsgenie/{id}',
    tags: ['TransportOpsgenie'],
    summary: 'Retrieves a TransportOpsgenie resource.',
    description: 'Retrieves a TransportOpsgenie resource.',
    successDescription: 'TransportOpsgenie resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportOpsgenieGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportOpsgenieId = os
  .route({
    method: 'PUT',
    path: '/api/transport-opsgenie/{id}',
    tags: ['TransportOpsgenie'],
    summary: 'Replaces the TransportOpsgenie resource.',
    description: 'Replaces the TransportOpsgenie resource.',
    successDescription: 'TransportOpsgenie resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      'opsgenieAlias?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The alias for the Opsgenie service.'),
      opsgenieApiKey: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The API key for the Opsgenie service. Stored in encrypted format.'),
      'opsgenieEntity?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The entity for the Opsgenie service.'),
      'opsgenieNote?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The note for the Opsgenie service.'),
      'opsgeniePriority?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The priority for the Opsgenie service.'),
      'opsgenieUser?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The user for the Opsgenie service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportOpsgenieGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportOpsgenieId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-opsgenie/{id}',
    tags: ['TransportOpsgenie'],
    summary: 'Removes the TransportOpsgenie resource.',
    description: 'Removes the TransportOpsgenie resource.',
    successStatus: 204,
    successDescription: 'TransportOpsgenie resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportOrangeSms = os
  .route({
    method: 'GET',
    path: '/api/transport-orange-sms',
    tags: ['TransportOrangeSms'],
    summary: 'Retrieves the collection of TransportOrangeSms resources.',
    description: 'Retrieves the collection of TransportOrangeSms resources.',
    successDescription: 'TransportOrangeSms collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportOrangeSmsGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportOrangeSms = os
  .route({
    method: 'POST',
    path: '/api/transport-orange-sms',
    tags: ['TransportOrangeSms'],
    summary: 'Creates a TransportOrangeSms resource.',
    description: 'Creates a TransportOrangeSms resource.',
    successStatus: 201,
    successDescription: 'TransportOrangeSms resource created',
  })
  .input(TransportOrangeSmsPostSchema)
  .output(TransportOrangeSmsGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportOrangeSmsId = os
  .route({
    method: 'GET',
    path: '/api/transport-orange-sms/{id}',
    tags: ['TransportOrangeSms'],
    summary: 'Retrieves a TransportOrangeSms resource.',
    description: 'Retrieves a TransportOrangeSms resource.',
    successDescription: 'TransportOrangeSms resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportOrangeSmsGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportOrangeSmsId = os
  .route({
    method: 'PUT',
    path: '/api/transport-orange-sms/{id}',
    tags: ['TransportOrangeSms'],
    summary: 'Replaces the TransportOrangeSms resource.',
    description: 'Replaces the TransportOrangeSms resource.',
    successDescription: 'TransportOrangeSms resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      orangeSmsClientId: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The app client ID for the Orange SMS service.'),
      orangeSmsClientSecret: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The app client secret for the Orange SMS service. Stored in encrypted format.'),
      orangeSmsFrom: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The sender phone number for the Orange SMS service.'),
      orangeSmsSenderName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The sender name for the Orange SMS service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportOrangeSmsGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportOrangeSmsId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-orange-sms/{id}',
    tags: ['TransportOrangeSms'],
    summary: 'Removes the TransportOrangeSms resource.',
    description: 'Removes the TransportOrangeSms resource.',
    successStatus: 204,
    successDescription: 'TransportOrangeSms resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportOvhCloud = os
  .route({
    method: 'GET',
    path: '/api/transport-ovh-cloud',
    tags: ['TransportOvhCloud'],
    summary: 'Retrieves the collection of TransportOvhCloud resources.',
    description: 'Retrieves the collection of TransportOvhCloud resources.',
    successDescription: 'TransportOvhCloud collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportOvhCloudGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportOvhCloud = os
  .route({
    method: 'POST',
    path: '/api/transport-ovh-cloud',
    tags: ['TransportOvhCloud'],
    summary: 'Creates a TransportOvhCloud resource.',
    description: 'Creates a TransportOvhCloud resource.',
    successStatus: 201,
    successDescription: 'TransportOvhCloud resource created',
  })
  .input(TransportOvhCloudPostSchema)
  .output(TransportOvhCloudGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportOvhCloudId = os
  .route({
    method: 'GET',
    path: '/api/transport-ovh-cloud/{id}',
    tags: ['TransportOvhCloud'],
    summary: 'Retrieves a TransportOvhCloud resource.',
    description: 'Retrieves a TransportOvhCloud resource.',
    successDescription: 'TransportOvhCloud resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportOvhCloudGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportOvhCloudId = os
  .route({
    method: 'PUT',
    path: '/api/transport-ovh-cloud/{id}',
    tags: ['TransportOvhCloud'],
    summary: 'Replaces the TransportOvhCloud resource.',
    description: 'Replaces the TransportOvhCloud resource.',
    successDescription: 'TransportOvhCloud resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      ovhCloudApplicationKey: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The application key for the OVHcloud service.'),
      ovhCloudApplicationSecret: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The application secret for the OVHcloud service. Stored in encrypted format.'),
      ovhCloudConsumerKey: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The consumer key for the OVHcloud service.'),
      'ovhCloudSender?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The optional sender for the OVHcloud service.'),
      ovhCloudServiceName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The service name for the OVHcloud service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportOvhCloudGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportOvhCloudId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-ovh-cloud/{id}',
    tags: ['TransportOvhCloud'],
    summary: 'Removes the TransportOvhCloud resource.',
    description: 'Removes the TransportOvhCloud resource.',
    successStatus: 204,
    successDescription: 'TransportOvhCloud resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportPagerDuty = os
  .route({
    method: 'GET',
    path: '/api/transport-pager-duty',
    tags: ['TransportPagerDuty'],
    summary: 'Retrieves the collection of TransportPagerDuty resources.',
    description: 'Retrieves the collection of TransportPagerDuty resources.',
    successDescription: 'TransportPagerDuty collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportPagerDutyGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportPagerDuty = os
  .route({
    method: 'POST',
    path: '/api/transport-pager-duty',
    tags: ['TransportPagerDuty'],
    summary: 'Creates a TransportPagerDuty resource.',
    description: 'Creates a TransportPagerDuty resource.',
    successStatus: 201,
    successDescription: 'TransportPagerDuty resource created',
  })
  .input(TransportPagerDutyPostSchema)
  .output(TransportPagerDutyGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportPagerDutyId = os
  .route({
    method: 'GET',
    path: '/api/transport-pager-duty/{id}',
    tags: ['TransportPagerDuty'],
    summary: 'Retrieves a TransportPagerDuty resource.',
    description: 'Retrieves a TransportPagerDuty resource.',
    successDescription: 'TransportPagerDuty resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportPagerDutyGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportPagerDutyId = os
  .route({
    method: 'PUT',
    path: '/api/transport-pager-duty/{id}',
    tags: ['TransportPagerDuty'],
    summary: 'Replaces the TransportPagerDuty resource.',
    description: 'Replaces the TransportPagerDuty resource.',
    successDescription: 'TransportPagerDuty resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      pagerDutyApiToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The API token for the Pager Duty service. Stored in encrypted format.'),
      'pagerDutyDedupKey?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The dedup key for the Pager Duty service.'),
      pagerDutyEventAction: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The event action for the Pager Duty service.'),
      'pagerDutyPayloadClass?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The payload class for the Pager Duty service.'),
      'pagerDutyPayloadComponent?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The payload component for the Pager Duty service.'),
      'pagerDutyPayloadGroup?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The payload group for the Pager Duty service.'),
      'pagerDutyPayloadSeverity?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The payload severity for the Pager Duty service.'),
      'pagerDutyPayloadSource?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The payload source for the Pager Duty service.'),
      pagerDutyRoutingKey: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The routing key for the Pager Duty service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportPagerDutyGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportPagerDutyId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-pager-duty/{id}',
    tags: ['TransportPagerDuty'],
    summary: 'Removes the TransportPagerDuty resource.',
    description: 'Removes the TransportPagerDuty resource.',
    successStatus: 204,
    successDescription: 'TransportPagerDuty resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportPagerTree = os
  .route({
    method: 'GET',
    path: '/api/transport-pager-tree',
    tags: ['TransportPagerTree'],
    summary: 'Retrieves the collection of TransportPagerTree resources.',
    description: 'Retrieves the collection of TransportPagerTree resources.',
    successDescription: 'TransportPagerTree collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportPagerTreeGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportPagerTree = os
  .route({
    method: 'POST',
    path: '/api/transport-pager-tree',
    tags: ['TransportPagerTree'],
    summary: 'Creates a TransportPagerTree resource.',
    description: 'Creates a TransportPagerTree resource.',
    successStatus: 201,
    successDescription: 'TransportPagerTree resource created',
  })
  .input(TransportPagerTreePostSchema)
  .output(TransportPagerTreeGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportPagerTreeId = os
  .route({
    method: 'GET',
    path: '/api/transport-pager-tree/{id}',
    tags: ['TransportPagerTree'],
    summary: 'Retrieves a TransportPagerTree resource.',
    description: 'Retrieves a TransportPagerTree resource.',
    successDescription: 'TransportPagerTree resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportPagerTreeGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportPagerTreeId = os
  .route({
    method: 'PUT',
    path: '/api/transport-pager-tree/{id}',
    tags: ['TransportPagerTree'],
    summary: 'Replaces the TransportPagerTree resource.',
    description: 'Replaces the TransportPagerTree resource.',
    successDescription: 'TransportPagerTree resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      pagerTreeAccessToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The access token for the Pager Tree service. Stored in encrypted format.'),
      'pagerTreeAccountUserId?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe(
          'The account user ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        ),
      'pagerTreeRouterId?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe(
          'The router ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        ),
      'pagerTreeTeamId?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe(
          'The team ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        ),
      pagerTreeUrgency: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The urgency for the Pager Tree service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportPagerTreeGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportPagerTreeId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-pager-tree/{id}',
    tags: ['TransportPagerTree'],
    summary: 'Removes the TransportPagerTree resource.',
    description: 'Removes the TransportPagerTree resource.',
    successStatus: 204,
    successDescription: 'TransportPagerTree resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportPlivo = os
  .route({
    method: 'GET',
    path: '/api/transport-plivo',
    tags: ['TransportPlivo'],
    summary: 'Retrieves the collection of TransportPlivo resources.',
    description: 'Retrieves the collection of TransportPlivo resources.',
    successDescription: 'TransportPlivo collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportPlivoGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportPlivo = os
  .route({
    method: 'POST',
    path: '/api/transport-plivo',
    tags: ['TransportPlivo'],
    summary: 'Creates a TransportPlivo resource.',
    description: 'Creates a TransportPlivo resource.',
    successStatus: 201,
    successDescription: 'TransportPlivo resource created',
  })
  .input(TransportPlivoPostSchema)
  .output(TransportPlivoGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportPlivoId = os
  .route({
    method: 'GET',
    path: '/api/transport-plivo/{id}',
    tags: ['TransportPlivo'],
    summary: 'Retrieves a TransportPlivo resource.',
    description: 'Retrieves a TransportPlivo resource.',
    successDescription: 'TransportPlivo resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportPlivoGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportPlivoId = os
  .route({
    method: 'PUT',
    path: '/api/transport-plivo/{id}',
    tags: ['TransportPlivo'],
    summary: 'Replaces the TransportPlivo resource.',
    description: 'Replaces the TransportPlivo resource.',
    successDescription: 'TransportPlivo resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      plivoAuthId: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The auth ID for the Plivo service.'),
      plivoAuthToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The auth token for the Plivo service. Stored in encrypted format.'),
      plivoFrom: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The sender value for the Plivo service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportPlivoGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportPlivoId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-plivo/{id}',
    tags: ['TransportPlivo'],
    summary: 'Removes the TransportPlivo resource.',
    description: 'Removes the TransportPlivo resource.',
    successStatus: 204,
    successDescription: 'TransportPlivo resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportPushbullet = os
  .route({
    method: 'GET',
    path: '/api/transport-pushbullet',
    tags: ['TransportPushbullet'],
    summary: 'Retrieves the collection of TransportPushbullet resources.',
    description: 'Retrieves the collection of TransportPushbullet resources.',
    successDescription: 'TransportPushbullet collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportPushbulletGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportPushbullet = os
  .route({
    method: 'POST',
    path: '/api/transport-pushbullet',
    tags: ['TransportPushbullet'],
    summary: 'Creates a TransportPushbullet resource.',
    description: 'Creates a TransportPushbullet resource.',
    successStatus: 201,
    successDescription: 'TransportPushbullet resource created',
  })
  .input(TransportPushbulletPostSchema)
  .output(TransportPushbulletGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportPushbulletId = os
  .route({
    method: 'GET',
    path: '/api/transport-pushbullet/{id}',
    tags: ['TransportPushbullet'],
    summary: 'Retrieves a TransportPushbullet resource.',
    description: 'Retrieves a TransportPushbullet resource.',
    successDescription: 'TransportPushbullet resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportPushbulletGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportPushbulletId = os
  .route({
    method: 'PUT',
    path: '/api/transport-pushbullet/{id}',
    tags: ['TransportPushbullet'],
    summary: 'Replaces the TransportPushbullet resource.',
    description: 'Replaces the TransportPushbullet resource.',
    successDescription: 'TransportPushbullet resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      pushbulletAccessToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The access token for the Pushbullet service. Stored in encrypted format.'),
      'pushbulletEmail?': type(
        type('string.email').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The recipient email for the Pushbullet service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportPushbulletGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportPushbulletId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-pushbullet/{id}',
    tags: ['TransportPushbullet'],
    summary: 'Removes the TransportPushbullet resource.',
    description: 'Removes the TransportPushbullet resource.',
    successStatus: 204,
    successDescription: 'TransportPushbullet resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportPushover = os
  .route({
    method: 'GET',
    path: '/api/transport-pushover',
    tags: ['TransportPushover'],
    summary: 'Retrieves the collection of TransportPushover resources.',
    description: 'Retrieves the collection of TransportPushover resources.',
    successDescription: 'TransportPushover collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportPushoverGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportPushover = os
  .route({
    method: 'POST',
    path: '/api/transport-pushover',
    tags: ['TransportPushover'],
    summary: 'Creates a TransportPushover resource.',
    description: 'Creates a TransportPushover resource.',
    successStatus: 201,
    successDescription: 'TransportPushover resource created',
  })
  .input(TransportPushoverPostSchema)
  .output(TransportPushoverGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportPushoverId = os
  .route({
    method: 'GET',
    path: '/api/transport-pushover/{id}',
    tags: ['TransportPushover'],
    summary: 'Retrieves a TransportPushover resource.',
    description: 'Retrieves a TransportPushover resource.',
    successDescription: 'TransportPushover resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportPushoverGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportPushoverId = os
  .route({
    method: 'PUT',
    path: '/api/transport-pushover/{id}',
    tags: ['TransportPushover'],
    summary: 'Replaces the TransportPushover resource.',
    description: 'Replaces the TransportPushover resource.',
    successDescription: 'TransportPushover resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      pushoverAppToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The app token for the Pushover service. Stored in encrypted format.'),
      pushoverUserKey: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The user key for the Pushover service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportPushoverGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportPushoverId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-pushover/{id}',
    tags: ['TransportPushover'],
    summary: 'Removes the TransportPushover resource.',
    description: 'Removes the TransportPushover resource.',
    successStatus: 204,
    successDescription: 'TransportPushover resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportPushy = os
  .route({
    method: 'GET',
    path: '/api/transport-pushy',
    tags: ['TransportPushy'],
    summary: 'Retrieves the collection of TransportPushy resources.',
    description: 'Retrieves the collection of TransportPushy resources.',
    successDescription: 'TransportPushy collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportPushyGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportPushy = os
  .route({
    method: 'POST',
    path: '/api/transport-pushy',
    tags: ['TransportPushy'],
    summary: 'Creates a TransportPushy resource.',
    description: 'Creates a TransportPushy resource.',
    successStatus: 201,
    successDescription: 'TransportPushy resource created',
  })
  .input(TransportPushyPostSchema)
  .output(TransportPushyGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportPushyId = os
  .route({
    method: 'GET',
    path: '/api/transport-pushy/{id}',
    tags: ['TransportPushy'],
    summary: 'Retrieves a TransportPushy resource.',
    description: 'Retrieves a TransportPushy resource.',
    successDescription: 'TransportPushy resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportPushyGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportPushyId = os
  .route({
    method: 'PUT',
    path: '/api/transport-pushy/{id}',
    tags: ['TransportPushy'],
    summary: 'Replaces the TransportPushy resource.',
    description: 'Replaces the TransportPushy resource.',
    successDescription: 'TransportPushy resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      pushyApiKey: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The API key for the Pushy service. Stored in encrypted format.'),
      pushyTo: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The recipient ID for the Pushy service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportPushyGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportPushyId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-pushy/{id}',
    tags: ['TransportPushy'],
    summary: 'Removes the TransportPushy resource.',
    description: 'Removes the TransportPushy resource.',
    successStatus: 204,
    successDescription: 'TransportPushy resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportRingCentral = os
  .route({
    method: 'GET',
    path: '/api/transport-ring-central',
    tags: ['TransportRingCentral'],
    summary: 'Retrieves the collection of TransportRingCentral resources.',
    description: 'Retrieves the collection of TransportRingCentral resources.',
    successDescription: 'TransportRingCentral collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportRingCentralGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportRingCentral = os
  .route({
    method: 'POST',
    path: '/api/transport-ring-central',
    tags: ['TransportRingCentral'],
    summary: 'Creates a TransportRingCentral resource.',
    description: 'Creates a TransportRingCentral resource.',
    successStatus: 201,
    successDescription: 'TransportRingCentral resource created',
  })
  .input(TransportRingCentralPostSchema)
  .output(TransportRingCentralGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportRingCentralId = os
  .route({
    method: 'GET',
    path: '/api/transport-ring-central/{id}',
    tags: ['TransportRingCentral'],
    summary: 'Retrieves a TransportRingCentral resource.',
    description: 'Retrieves a TransportRingCentral resource.',
    successDescription: 'TransportRingCentral resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportRingCentralGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportRingCentralId = os
  .route({
    method: 'PUT',
    path: '/api/transport-ring-central/{id}',
    tags: ['TransportRingCentral'],
    summary: 'Replaces the TransportRingCentral resource.',
    description: 'Replaces the TransportRingCentral resource.',
    successDescription: 'TransportRingCentral resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      ringCentralApiToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The API token for the Ring Central service. Stored in encrypted format.'),
      ringCentralFrom: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The sender value for the Ring Central service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportRingCentralGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportRingCentralId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-ring-central/{id}',
    tags: ['TransportRingCentral'],
    summary: 'Removes the TransportRingCentral resource.',
    description: 'Removes the TransportRingCentral resource.',
    successStatus: 204,
    successDescription: 'TransportRingCentral resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportRocketChat = os
  .route({
    method: 'GET',
    path: '/api/transport-rocket-chat',
    tags: ['TransportRocketChat'],
    summary: 'Retrieves the collection of TransportRocketChat resources.',
    description: 'Retrieves the collection of TransportRocketChat resources.',
    successDescription: 'TransportRocketChat collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportRocketChatGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportRocketChat = os
  .route({
    method: 'POST',
    path: '/api/transport-rocket-chat',
    tags: ['TransportRocketChat'],
    summary: 'Creates a TransportRocketChat resource.',
    description: 'Creates a TransportRocketChat resource.',
    successStatus: 201,
    successDescription: 'TransportRocketChat resource created',
  })
  .input(TransportRocketChatPostSchema)
  .output(TransportRocketChatGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportRocketChatId = os
  .route({
    method: 'GET',
    path: '/api/transport-rocket-chat/{id}',
    tags: ['TransportRocketChat'],
    summary: 'Retrieves a TransportRocketChat resource.',
    description: 'Retrieves a TransportRocketChat resource.',
    successDescription: 'TransportRocketChat resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportRocketChatGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportRocketChatId = os
  .route({
    method: 'PUT',
    path: '/api/transport-rocket-chat/{id}',
    tags: ['TransportRocketChat'],
    summary: 'Replaces the TransportRocketChat resource.',
    description: 'Replaces the TransportRocketChat resource.',
    successDescription: 'TransportRocketChat resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      rocketChatChannel: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The channel for the Rocket Chat service.'),
      rocketChatToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The access token for the Rocket Chat service. Stored in encrypted format.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportRocketChatGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportRocketChatId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-rocket-chat/{id}',
    tags: ['TransportRocketChat'],
    summary: 'Removes the TransportRocketChat resource.',
    description: 'Removes the TransportRocketChat resource.',
    successStatus: 204,
    successDescription: 'TransportRocketChat resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportSendberry = os
  .route({
    method: 'GET',
    path: '/api/transport-sendberry',
    tags: ['TransportSendberry'],
    summary: 'Retrieves the collection of TransportSendberry resources.',
    description: 'Retrieves the collection of TransportSendberry resources.',
    successDescription: 'TransportSendberry collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportSendberryGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportSendberry = os
  .route({
    method: 'POST',
    path: '/api/transport-sendberry',
    tags: ['TransportSendberry'],
    summary: 'Creates a TransportSendberry resource.',
    description: 'Creates a TransportSendberry resource.',
    successStatus: 201,
    successDescription: 'TransportSendberry resource created',
  })
  .input(TransportSendberryPostSchema)
  .output(TransportSendberryGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportSendberryId = os
  .route({
    method: 'GET',
    path: '/api/transport-sendberry/{id}',
    tags: ['TransportSendberry'],
    summary: 'Retrieves a TransportSendberry resource.',
    description: 'Retrieves a TransportSendberry resource.',
    successDescription: 'TransportSendberry resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportSendberryGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportSendberryId = os
  .route({
    method: 'PUT',
    path: '/api/transport-sendberry/{id}',
    tags: ['TransportSendberry'],
    summary: 'Replaces the TransportSendberry resource.',
    description: 'Replaces the TransportSendberry resource.',
    successDescription: 'TransportSendberry resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      sendberryAuthKey: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The auth key for the Sendberry service.'),
      sendberryFrom: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The sender name or phone number for the Sendberry service.'),
      sendberryPassword: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The password for the Sendberry service. Stored in encrypted format.'),
      sendberryUsername: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The username for the Sendberry service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportSendberryGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportSendberryId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-sendberry/{id}',
    tags: ['TransportSendberry'],
    summary: 'Removes the TransportSendberry resource.',
    description: 'Removes the TransportSendberry resource.',
    successStatus: 204,
    successDescription: 'TransportSendberry resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportSendinblue = os
  .route({
    method: 'GET',
    path: '/api/transport-sendinblue',
    tags: ['TransportSendinblue'],
    summary: 'Retrieves the collection of TransportSendinblue resources.',
    description: 'Retrieves the collection of TransportSendinblue resources.',
    successDescription: 'TransportSendinblue collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportSendinblueGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportSendinblue = os
  .route({
    method: 'POST',
    path: '/api/transport-sendinblue',
    tags: ['TransportSendinblue'],
    summary: 'Creates a TransportSendinblue resource.',
    description: 'Creates a TransportSendinblue resource.',
    successStatus: 201,
    successDescription: 'TransportSendinblue resource created',
  })
  .input(TransportSendinbluePostSchema)
  .output(TransportSendinblueGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportSendinblueId = os
  .route({
    method: 'GET',
    path: '/api/transport-sendinblue/{id}',
    tags: ['TransportSendinblue'],
    summary: 'Retrieves a TransportSendinblue resource.',
    description: 'Retrieves a TransportSendinblue resource.',
    successDescription: 'TransportSendinblue resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportSendinblueGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportSendinblueId = os
  .route({
    method: 'PUT',
    path: '/api/transport-sendinblue/{id}',
    tags: ['TransportSendinblue'],
    summary: 'Replaces the TransportSendinblue resource.',
    description: 'Replaces the TransportSendinblue resource.',
    successDescription: 'TransportSendinblue resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      sendinblueApiKey: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The API key for the Sendinblue service. Stored in encrypted format.'),
      sendinblueSenderPhone: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The sender phone number for the Sendinblue service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportSendinblueGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportSendinblueId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-sendinblue/{id}',
    tags: ['TransportSendinblue'],
    summary: 'Removes the TransportSendinblue resource.',
    description: 'Removes the TransportSendinblue resource.',
    successStatus: 204,
    successDescription: 'TransportSendinblue resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportSimpleTextin = os
  .route({
    method: 'GET',
    path: '/api/transport-simple-textin',
    tags: ['TransportSimpleTextin'],
    summary: 'Retrieves the collection of TransportSimpleTextin resources.',
    description: 'Retrieves the collection of TransportSimpleTextin resources.',
    successDescription: 'TransportSimpleTextin collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportSimpleTextinGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportSimpleTextin = os
  .route({
    method: 'POST',
    path: '/api/transport-simple-textin',
    tags: ['TransportSimpleTextin'],
    summary: 'Creates a TransportSimpleTextin resource.',
    description: 'Creates a TransportSimpleTextin resource.',
    successStatus: 201,
    successDescription: 'TransportSimpleTextin resource created',
  })
  .input(TransportSimpleTextinPostSchema)
  .output(TransportSimpleTextinGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportSimpleTextinId = os
  .route({
    method: 'GET',
    path: '/api/transport-simple-textin/{id}',
    tags: ['TransportSimpleTextin'],
    summary: 'Retrieves a TransportSimpleTextin resource.',
    description: 'Retrieves a TransportSimpleTextin resource.',
    successDescription: 'TransportSimpleTextin resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportSimpleTextinGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportSimpleTextinId = os
  .route({
    method: 'PUT',
    path: '/api/transport-simple-textin/{id}',
    tags: ['TransportSimpleTextin'],
    summary: 'Replaces the TransportSimpleTextin resource.',
    description: 'Replaces the TransportSimpleTextin resource.',
    successDescription: 'TransportSimpleTextin resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      simpleTextinApiKey: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The API key for the SimpleTextin service. Stored in encrypted format.'),
      'simpleTextinFrom?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The from value for the SimpleTextin service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportSimpleTextinGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportSimpleTextinId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-simple-textin/{id}',
    tags: ['TransportSimpleTextin'],
    summary: 'Removes the TransportSimpleTextin resource.',
    description: 'Removes the TransportSimpleTextin resource.',
    successStatus: 204,
    successDescription: 'TransportSimpleTextin resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportSinch = os
  .route({
    method: 'GET',
    path: '/api/transport-sinch',
    tags: ['TransportSinch'],
    summary: 'Retrieves the collection of TransportSinch resources.',
    description: 'Retrieves the collection of TransportSinch resources.',
    successDescription: 'TransportSinch collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportSinchGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportSinch = os
  .route({
    method: 'POST',
    path: '/api/transport-sinch',
    tags: ['TransportSinch'],
    summary: 'Creates a TransportSinch resource.',
    description: 'Creates a TransportSinch resource.',
    successStatus: 201,
    successDescription: 'TransportSinch resource created',
  })
  .input(TransportSinchPostSchema)
  .output(TransportSinchGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportSinchId = os
  .route({
    method: 'GET',
    path: '/api/transport-sinch/{id}',
    tags: ['TransportSinch'],
    summary: 'Retrieves a TransportSinch resource.',
    description: 'Retrieves a TransportSinch resource.',
    successDescription: 'TransportSinch resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportSinchGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportSinchId = os
  .route({
    method: 'PUT',
    path: '/api/transport-sinch/{id}',
    tags: ['TransportSinch'],
    summary: 'Replaces the TransportSinch resource.',
    description: 'Replaces the TransportSinch resource.',
    successDescription: 'TransportSinch resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      sinchAuthToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The auth token for the Sinch service. Stored in encrypted format.'),
      sinchFrom: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The sender for the Sinch service.'),
      sinchServicePlanId: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The service plan ID for the Sinch service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportSinchGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportSinchId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-sinch/{id}',
    tags: ['TransportSinch'],
    summary: 'Removes the TransportSinch resource.',
    description: 'Removes the TransportSinch resource.',
    successStatus: 204,
    successDescription: 'TransportSinch resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportSlack = os
  .route({
    method: 'GET',
    path: '/api/transport-slack',
    tags: ['TransportSlack'],
    summary: 'Retrieves the collection of TransportSlack resources.',
    description: 'Retrieves the collection of TransportSlack resources.',
    successDescription: 'TransportSlack collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportSlackGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportSlack = os
  .route({
    method: 'POST',
    path: '/api/transport-slack',
    tags: ['TransportSlack'],
    summary: 'Creates a TransportSlack resource.',
    description: 'Creates a TransportSlack resource.',
    successStatus: 201,
    successDescription: 'TransportSlack resource created',
  })
  .input(TransportSlackPostSchema)
  .output(TransportSlackGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportSlackId = os
  .route({
    method: 'GET',
    path: '/api/transport-slack/{id}',
    tags: ['TransportSlack'],
    summary: 'Retrieves a TransportSlack resource.',
    description: 'Retrieves a TransportSlack resource.',
    successDescription: 'TransportSlack resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportSlackGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportSlackId = os
  .route({
    method: 'PUT',
    path: '/api/transport-slack/{id}',
    tags: ['TransportSlack'],
    summary: 'Replaces the TransportSlack resource.',
    description: 'Replaces the TransportSlack resource.',
    successDescription: 'TransportSlack resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      slackChannel: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe(
          'The channel (channel, private group, or IM channel to send message to, it can be an encoded ID, or a name) for the Slack service.',
        ),
      slackToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The token for the Slack service. Stored in encrypted format.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportSlackGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportSlackId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-slack/{id}',
    tags: ['TransportSlack'],
    summary: 'Removes the TransportSlack resource.',
    description: 'Removes the TransportSlack resource.',
    successStatus: 204,
    successDescription: 'TransportSlack resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportSmsBiuras = os
  .route({
    method: 'GET',
    path: '/api/transport-sms-biuras',
    tags: ['TransportSmsBiuras'],
    summary: 'Retrieves the collection of TransportSmsBiuras resources.',
    description: 'Retrieves the collection of TransportSmsBiuras resources.',
    successDescription: 'TransportSmsBiuras collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportSmsBiurasGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportSmsBiuras = os
  .route({
    method: 'POST',
    path: '/api/transport-sms-biuras',
    tags: ['TransportSmsBiuras'],
    summary: 'Creates a TransportSmsBiuras resource.',
    description: 'Creates a TransportSmsBiuras resource.',
    successStatus: 201,
    successDescription: 'TransportSmsBiuras resource created',
  })
  .input(TransportSmsBiurasPostSchema)
  .output(TransportSmsBiurasGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportSmsBiurasId = os
  .route({
    method: 'GET',
    path: '/api/transport-sms-biuras/{id}',
    tags: ['TransportSmsBiuras'],
    summary: 'Retrieves a TransportSmsBiuras resource.',
    description: 'Retrieves a TransportSmsBiuras resource.',
    successDescription: 'TransportSmsBiuras resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportSmsBiurasGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportSmsBiurasId = os
  .route({
    method: 'PUT',
    path: '/api/transport-sms-biuras/{id}',
    tags: ['TransportSmsBiuras'],
    summary: 'Replaces the TransportSmsBiuras resource.',
    description: 'Replaces the TransportSmsBiuras resource.',
    successDescription: 'TransportSmsBiuras resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      smsBiurasApiKey: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The API key for the SMSBIURAS service. Stored in encrypted format.'),
      smsBiurasFrom: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The sender for the SMSBIURAS service.'),
      smsBiurasUid: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The client code for the SMSBIURAS service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportSmsBiurasGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportSmsBiurasId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-sms-biuras/{id}',
    tags: ['TransportSmsBiuras'],
    summary: 'Removes the TransportSmsBiuras resource.',
    description: 'Removes the TransportSmsBiuras resource.',
    successStatus: 204,
    successDescription: 'TransportSmsBiuras resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportSmsFactor = os
  .route({
    method: 'GET',
    path: '/api/transport-sms-factor',
    tags: ['TransportSmsFactor'],
    summary: 'Retrieves the collection of TransportSmsFactor resources.',
    description: 'Retrieves the collection of TransportSmsFactor resources.',
    successDescription: 'TransportSmsFactor collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportSmsFactorGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportSmsFactor = os
  .route({
    method: 'POST',
    path: '/api/transport-sms-factor',
    tags: ['TransportSmsFactor'],
    summary: 'Creates a TransportSmsFactor resource.',
    description: 'Creates a TransportSmsFactor resource.',
    successStatus: 201,
    successDescription: 'TransportSmsFactor resource created',
  })
  .input(TransportSmsFactorPostSchema)
  .output(TransportSmsFactorGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportSmsFactorId = os
  .route({
    method: 'GET',
    path: '/api/transport-sms-factor/{id}',
    tags: ['TransportSmsFactor'],
    summary: 'Retrieves a TransportSmsFactor resource.',
    description: 'Retrieves a TransportSmsFactor resource.',
    successDescription: 'TransportSmsFactor resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportSmsFactorGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportSmsFactorId = os
  .route({
    method: 'PUT',
    path: '/api/transport-sms-factor/{id}',
    tags: ['TransportSmsFactor'],
    summary: 'Replaces the TransportSmsFactor resource.',
    description: 'Replaces the TransportSmsFactor resource.',
    successDescription: 'TransportSmsFactor resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      smsFactorPushType: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The push type for the SMSFactor service.'),
      smsFactorSender: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The sender value for the SMSFactor service.'),
      smsFactorToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The token for the SMSFactor service. Stored in encrypted format.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportSmsFactorGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportSmsFactorId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-sms-factor/{id}',
    tags: ['TransportSmsFactor'],
    summary: 'Removes the TransportSmsFactor resource.',
    description: 'Removes the TransportSmsFactor resource.',
    successStatus: 204,
    successDescription: 'TransportSmsFactor resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportSms77 = os
  .route({
    method: 'GET',
    path: '/api/transport-sms77',
    tags: ['TransportSms77'],
    summary: 'Retrieves the collection of TransportSms77 resources.',
    description: 'Retrieves the collection of TransportSms77 resources.',
    successDescription: 'TransportSms77 collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportSms77GetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportSms77 = os
  .route({
    method: 'POST',
    path: '/api/transport-sms77',
    tags: ['TransportSms77'],
    summary: 'Creates a TransportSms77 resource.',
    description: 'Creates a TransportSms77 resource.',
    successStatus: 201,
    successDescription: 'TransportSms77 resource created',
  })
  .input(TransportSms77PostSchema)
  .output(TransportSms77GetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportSms77Id = os
  .route({
    method: 'GET',
    path: '/api/transport-sms77/{id}',
    tags: ['TransportSms77'],
    summary: 'Retrieves a TransportSms77 resource.',
    description: 'Retrieves a TransportSms77 resource.',
    successDescription: 'TransportSms77 resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportSms77GetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportSms77Id = os
  .route({
    method: 'PUT',
    path: '/api/transport-sms77/{id}',
    tags: ['TransportSms77'],
    summary: 'Replaces the TransportSms77 resource.',
    description: 'Replaces the TransportSms77 resource.',
    successDescription: 'TransportSms77 resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      sms77ApiKey: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The API key for the Sms77 service. Stored in encrypted format.'),
      'sms77From?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The optional sender for the Sms77 service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportSms77GetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportSms77Id = os
  .route({
    method: 'DELETE',
    path: '/api/transport-sms77/{id}',
    tags: ['TransportSms77'],
    summary: 'Removes the TransportSms77 resource.',
    description: 'Removes the TransportSms77 resource.',
    successStatus: 204,
    successDescription: 'TransportSms77 resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportSmsapi = os
  .route({
    method: 'GET',
    path: '/api/transport-smsapi',
    tags: ['TransportSmsapi'],
    summary: 'Retrieves the collection of TransportSmsapi resources.',
    description: 'Retrieves the collection of TransportSmsapi resources.',
    successDescription: 'TransportSmsapi collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportSmsapiGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportSmsapi = os
  .route({
    method: 'POST',
    path: '/api/transport-smsapi',
    tags: ['TransportSmsapi'],
    summary: 'Creates a TransportSmsapi resource.',
    description: 'Creates a TransportSmsapi resource.',
    successStatus: 201,
    successDescription: 'TransportSmsapi resource created',
  })
  .input(TransportSmsapiPostSchema)
  .output(TransportSmsapiGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportSmsapiId = os
  .route({
    method: 'GET',
    path: '/api/transport-smsapi/{id}',
    tags: ['TransportSmsapi'],
    summary: 'Retrieves a TransportSmsapi resource.',
    description: 'Retrieves a TransportSmsapi resource.',
    successDescription: 'TransportSmsapi resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportSmsapiGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportSmsapiId = os
  .route({
    method: 'PUT',
    path: '/api/transport-smsapi/{id}',
    tags: ['TransportSmsapi'],
    summary: 'Replaces the TransportSmsapi resource.',
    description: 'Replaces the TransportSmsapi resource.',
    successDescription: 'TransportSmsapi resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      smsapiFrom: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The sender name for the SMS API service.'),
      smsapiToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The API token for the SMS API service. Stored in encrypted format.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportSmsapiGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportSmsapiId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-smsapi/{id}',
    tags: ['TransportSmsapi'],
    summary: 'Removes the TransportSmsapi resource.',
    description: 'Removes the TransportSmsapi resource.',
    successStatus: 204,
    successDescription: 'TransportSmsapi resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportSmsc = os
  .route({
    method: 'GET',
    path: '/api/transport-smsc',
    tags: ['TransportSmsc'],
    summary: 'Retrieves the collection of TransportSmsc resources.',
    description: 'Retrieves the collection of TransportSmsc resources.',
    successDescription: 'TransportSmsc collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportSmscGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportSmsc = os
  .route({
    method: 'POST',
    path: '/api/transport-smsc',
    tags: ['TransportSmsc'],
    summary: 'Creates a TransportSmsc resource.',
    description: 'Creates a TransportSmsc resource.',
    successStatus: 201,
    successDescription: 'TransportSmsc resource created',
  })
  .input(TransportSmscPostSchema)
  .output(TransportSmscGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportSmscId = os
  .route({
    method: 'GET',
    path: '/api/transport-smsc/{id}',
    tags: ['TransportSmsc'],
    summary: 'Retrieves a TransportSmsc resource.',
    description: 'Retrieves a TransportSmsc resource.',
    successDescription: 'TransportSmsc resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportSmscGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportSmscId = os
  .route({
    method: 'PUT',
    path: '/api/transport-smsc/{id}',
    tags: ['TransportSmsc'],
    summary: 'Replaces the TransportSmsc resource.',
    description: 'Replaces the TransportSmsc resource.',
    successDescription: 'TransportSmsc resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      smscFrom: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The sender (NB: text identity, not a phone number) for the Smsc service.'),
      smscLogin: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The login for the Smsc service.'),
      smscPassword: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The API password for the Smsc service. Stored in encrypted format.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportSmscGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportSmscId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-smsc/{id}',
    tags: ['TransportSmsc'],
    summary: 'Removes the TransportSmsc resource.',
    description: 'Removes the TransportSmsc resource.',
    successStatus: 204,
    successDescription: 'TransportSmsc resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportSmsmode = os
  .route({
    method: 'GET',
    path: '/api/transport-smsmode',
    tags: ['TransportSmsmode'],
    summary: 'Retrieves the collection of TransportSmsmode resources.',
    description: 'Retrieves the collection of TransportSmsmode resources.',
    successDescription: 'TransportSmsmode collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportSmsmodeGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportSmsmode = os
  .route({
    method: 'POST',
    path: '/api/transport-smsmode',
    tags: ['TransportSmsmode'],
    summary: 'Creates a TransportSmsmode resource.',
    description: 'Creates a TransportSmsmode resource.',
    successStatus: 201,
    successDescription: 'TransportSmsmode resource created',
  })
  .input(TransportSmsmodePostSchema)
  .output(TransportSmsmodeGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportSmsmodeId = os
  .route({
    method: 'GET',
    path: '/api/transport-smsmode/{id}',
    tags: ['TransportSmsmode'],
    summary: 'Retrieves a TransportSmsmode resource.',
    description: 'Retrieves a TransportSmsmode resource.',
    successDescription: 'TransportSmsmode resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportSmsmodeGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportSmsmodeId = os
  .route({
    method: 'PUT',
    path: '/api/transport-smsmode/{id}',
    tags: ['TransportSmsmode'],
    summary: 'Replaces the TransportSmsmode resource.',
    description: 'Replaces the TransportSmsmode resource.',
    successDescription: 'TransportSmsmode resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      smsmodeApiKey: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The API key for the Smsmode service. Stored in encrypted format.'),
      smsmodeFrom: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The from value for the Smsmode service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportSmsmodeGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportSmsmodeId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-smsmode/{id}',
    tags: ['TransportSmsmode'],
    summary: 'Removes the TransportSmsmode resource.',
    description: 'Removes the TransportSmsmode resource.',
    successStatus: 204,
    successDescription: 'TransportSmsmode resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportSpotHit = os
  .route({
    method: 'GET',
    path: '/api/transport-spot-hit',
    tags: ['TransportSpotHit'],
    summary: 'Retrieves the collection of TransportSpotHit resources.',
    description: 'Retrieves the collection of TransportSpotHit resources.',
    successDescription: 'TransportSpotHit collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportSpotHitGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportSpotHit = os
  .route({
    method: 'POST',
    path: '/api/transport-spot-hit',
    tags: ['TransportSpotHit'],
    summary: 'Creates a TransportSpotHit resource.',
    description: 'Creates a TransportSpotHit resource.',
    successStatus: 201,
    successDescription: 'TransportSpotHit resource created',
  })
  .input(TransportSpotHitPostSchema)
  .output(TransportSpotHitGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportSpotHitId = os
  .route({
    method: 'GET',
    path: '/api/transport-spot-hit/{id}',
    tags: ['TransportSpotHit'],
    summary: 'Retrieves a TransportSpotHit resource.',
    description: 'Retrieves a TransportSpotHit resource.',
    successDescription: 'TransportSpotHit resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportSpotHitGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportSpotHitId = os
  .route({
    method: 'PUT',
    path: '/api/transport-spot-hit/{id}',
    tags: ['TransportSpotHit'],
    summary: 'Replaces the TransportSpotHit resource.',
    description: 'Replaces the TransportSpotHit resource.',
    successDescription: 'TransportSpotHit resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      spotHitFrom: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe(
          'The sender (3-11 letters, default is a 5 digits phone number) for the Spot-Hit service.',
        ),
      spotHitToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The API token for the Spot-Hit service. Stored in encrypted format.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportSpotHitGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportSpotHitId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-spot-hit/{id}',
    tags: ['TransportSpotHit'],
    summary: 'Removes the TransportSpotHit resource.',
    description: 'Removes the TransportSpotHit resource.',
    successStatus: 204,
    successDescription: 'TransportSpotHit resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportTelegram = os
  .route({
    method: 'GET',
    path: '/api/transport-telegram',
    tags: ['TransportTelegram'],
    summary: 'Retrieves the collection of TransportTelegram resources.',
    description: 'Retrieves the collection of TransportTelegram resources.',
    successDescription: 'TransportTelegram collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportTelegramGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportTelegram = os
  .route({
    method: 'POST',
    path: '/api/transport-telegram',
    tags: ['TransportTelegram'],
    summary: 'Creates a TransportTelegram resource.',
    description: 'Creates a TransportTelegram resource.',
    successStatus: 201,
    successDescription: 'TransportTelegram resource created',
  })
  .input(TransportTelegramPostSchema)
  .output(TransportTelegramGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportTelegramId = os
  .route({
    method: 'GET',
    path: '/api/transport-telegram/{id}',
    tags: ['TransportTelegram'],
    summary: 'Retrieves a TransportTelegram resource.',
    description: 'Retrieves a TransportTelegram resource.',
    successDescription: 'TransportTelegram resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportTelegramGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportTelegramId = os
  .route({
    method: 'PUT',
    path: '/api/transport-telegram/{id}',
    tags: ['TransportTelegram'],
    summary: 'Replaces the TransportTelegram resource.',
    description: 'Replaces the TransportTelegram resource.',
    successDescription: 'TransportTelegram resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      telegramChatId: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The chat ID for the Telegram service.'),
      telegramToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The token for the Telegram service. Stored in encrypted format.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportTelegramGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportTelegramId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-telegram/{id}',
    tags: ['TransportTelegram'],
    summary: 'Removes the TransportTelegram resource.',
    description: 'Removes the TransportTelegram resource.',
    successStatus: 204,
    successDescription: 'TransportTelegram resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportTelnyx = os
  .route({
    method: 'GET',
    path: '/api/transport-telnyx',
    tags: ['TransportTelnyx'],
    summary: 'Retrieves the collection of TransportTelnyx resources.',
    description: 'Retrieves the collection of TransportTelnyx resources.',
    successDescription: 'TransportTelnyx collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportTelnyxGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportTelnyx = os
  .route({
    method: 'POST',
    path: '/api/transport-telnyx',
    tags: ['TransportTelnyx'],
    summary: 'Creates a TransportTelnyx resource.',
    description: 'Creates a TransportTelnyx resource.',
    successStatus: 201,
    successDescription: 'TransportTelnyx resource created',
  })
  .input(TransportTelnyxPostSchema)
  .output(TransportTelnyxGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportTelnyxId = os
  .route({
    method: 'GET',
    path: '/api/transport-telnyx/{id}',
    tags: ['TransportTelnyx'],
    summary: 'Retrieves a TransportTelnyx resource.',
    description: 'Retrieves a TransportTelnyx resource.',
    successDescription: 'TransportTelnyx resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportTelnyxGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportTelnyxId = os
  .route({
    method: 'PUT',
    path: '/api/transport-telnyx/{id}',
    tags: ['TransportTelnyx'],
    summary: 'Replaces the TransportTelnyx resource.',
    description: 'Replaces the TransportTelnyx resource.',
    successDescription: 'TransportTelnyx resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      telnyxApiKey: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The API key for the Telnyx service. Stored in encrypted format.'),
      telnyxFrom: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The from value for the Telnyx service.'),
      telnyxMessagingProfileId: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe(
          'The messaging profile ID (You need this in order to show a name to the recipient instead of just the phone number) for the Telnyx service.',
        ),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportTelnyxGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportTelnyxId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-telnyx/{id}',
    tags: ['TransportTelnyx'],
    summary: 'Removes the TransportTelnyx resource.',
    description: 'Removes the TransportTelnyx resource.',
    successStatus: 204,
    successDescription: 'TransportTelnyx resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportTermii = os
  .route({
    method: 'GET',
    path: '/api/transport-termii',
    tags: ['TransportTermii'],
    summary: 'Retrieves the collection of TransportTermii resources.',
    description: 'Retrieves the collection of TransportTermii resources.',
    successDescription: 'TransportTermii collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportTermiiGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportTermii = os
  .route({
    method: 'POST',
    path: '/api/transport-termii',
    tags: ['TransportTermii'],
    summary: 'Creates a TransportTermii resource.',
    description: 'Creates a TransportTermii resource.',
    successStatus: 201,
    successDescription: 'TransportTermii resource created',
  })
  .input(TransportTermiiPostSchema)
  .output(TransportTermiiGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportTermiiId = os
  .route({
    method: 'GET',
    path: '/api/transport-termii/{id}',
    tags: ['TransportTermii'],
    summary: 'Retrieves a TransportTermii resource.',
    description: 'Retrieves a TransportTermii resource.',
    successDescription: 'TransportTermii resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportTermiiGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportTermiiId = os
  .route({
    method: 'PUT',
    path: '/api/transport-termii/{id}',
    tags: ['TransportTermii'],
    summary: 'Replaces the TransportTermii resource.',
    description: 'Replaces the TransportTermii resource.',
    successDescription: 'TransportTermii resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      termiiApiKey: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The API key for the Termii service. Stored in encrypted format.'),
      termiiChannel: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The channel for the Termii service.'),
      termiiFrom: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The sender value for the Termii service.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
    }),
  )
  .output(TransportTermiiGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportTermiiId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-termii/{id}',
    tags: ['TransportTermii'],
    summary: 'Removes the TransportTermii resource.',
    description: 'Removes the TransportTermii resource.',
    successStatus: 204,
    successDescription: 'TransportTermii resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportTrello = os
  .route({
    method: 'GET',
    path: '/api/transport-trello',
    tags: ['TransportTrello'],
    summary: 'Retrieves the collection of TransportTrello resources.',
    description: 'Retrieves the collection of TransportTrello resources.',
    successDescription: 'TransportTrello collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportTrelloGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportTrello = os
  .route({
    method: 'POST',
    path: '/api/transport-trello',
    tags: ['TransportTrello'],
    summary: 'Creates a TransportTrello resource.',
    description: 'Creates a TransportTrello resource.',
    successStatus: 201,
    successDescription: 'TransportTrello resource created',
  })
  .input(TransportTrelloPostSchema)
  .output(TransportTrelloGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportTrelloId = os
  .route({
    method: 'GET',
    path: '/api/transport-trello/{id}',
    tags: ['TransportTrello'],
    summary: 'Retrieves a TransportTrello resource.',
    description: 'Retrieves a TransportTrello resource.',
    successDescription: 'TransportTrello resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportTrelloGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportTrelloId = os
  .route({
    method: 'PUT',
    path: '/api/transport-trello/{id}',
    tags: ['TransportTrello'],
    summary: 'Replaces the TransportTrello resource.',
    description: 'Replaces the TransportTrello resource.',
    successDescription: 'TransportTrello resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
      trelloApiKey: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The API key for the Trello service.'),
      trelloApiToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The API token for the Trello service. Stored in encrypted format.'),
      trelloListId: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The list ID for the Trello service.'),
    }),
  )
  .output(TransportTrelloGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportTrelloId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-trello/{id}',
    tags: ['TransportTrello'],
    summary: 'Removes the TransportTrello resource.',
    description: 'Removes the TransportTrello resource.',
    successStatus: 204,
    successDescription: 'TransportTrello resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportTurboSms = os
  .route({
    method: 'GET',
    path: '/api/transport-turbo-sms',
    tags: ['TransportTurboSms'],
    summary: 'Retrieves the collection of TransportTurboSms resources.',
    description: 'Retrieves the collection of TransportTurboSms resources.',
    successDescription: 'TransportTurboSms collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportTurboSmsGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportTurboSms = os
  .route({
    method: 'POST',
    path: '/api/transport-turbo-sms',
    tags: ['TransportTurboSms'],
    summary: 'Creates a TransportTurboSms resource.',
    description: 'Creates a TransportTurboSms resource.',
    successStatus: 201,
    successDescription: 'TransportTurboSms resource created',
  })
  .input(TransportTurboSmsPostSchema)
  .output(TransportTurboSmsGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportTurboSmsId = os
  .route({
    method: 'GET',
    path: '/api/transport-turbo-sms/{id}',
    tags: ['TransportTurboSms'],
    summary: 'Retrieves a TransportTurboSms resource.',
    description: 'Retrieves a TransportTurboSms resource.',
    successDescription: 'TransportTurboSms resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportTurboSmsGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportTurboSmsId = os
  .route({
    method: 'PUT',
    path: '/api/transport-turbo-sms/{id}',
    tags: ['TransportTurboSms'],
    summary: 'Replaces the TransportTurboSms resource.',
    description: 'Replaces the TransportTurboSms resource.',
    successDescription: 'TransportTurboSms resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
      turboSmsAuthToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The auth token for the TurboSms service. Stored in encrypted format.'),
      turboSmsFrom: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe(
          'The sender name (should be alphanumeric, max 20 characters and activated in your TurboSms account) for the TurboSms service.',
        ),
    }),
  )
  .output(TransportTurboSmsGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportTurboSmsId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-turbo-sms/{id}',
    tags: ['TransportTurboSms'],
    summary: 'Removes the TransportTurboSms resource.',
    description: 'Removes the TransportTurboSms resource.',
    successStatus: 204,
    successDescription: 'TransportTurboSms resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportTwilio = os
  .route({
    method: 'GET',
    path: '/api/transport-twilio',
    tags: ['TransportTwilio'],
    summary: 'Retrieves the collection of TransportTwilio resources.',
    description: 'Retrieves the collection of TransportTwilio resources.',
    successDescription: 'TransportTwilio collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportTwilioGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportTwilio = os
  .route({
    method: 'POST',
    path: '/api/transport-twilio',
    tags: ['TransportTwilio'],
    summary: 'Creates a TransportTwilio resource.',
    description: 'Creates a TransportTwilio resource.',
    successStatus: 201,
    successDescription: 'TransportTwilio resource created',
  })
  .input(TransportTwilioPostSchema)
  .output(TransportTwilioGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportTwilioId = os
  .route({
    method: 'GET',
    path: '/api/transport-twilio/{id}',
    tags: ['TransportTwilio'],
    summary: 'Retrieves a TransportTwilio resource.',
    description: 'Retrieves a TransportTwilio resource.',
    successDescription: 'TransportTwilio resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportTwilioGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportTwilioId = os
  .route({
    method: 'PUT',
    path: '/api/transport-twilio/{id}',
    tags: ['TransportTwilio'],
    summary: 'Replaces the TransportTwilio resource.',
    description: 'Replaces the TransportTwilio resource.',
    successDescription: 'TransportTwilio resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
      twilioFrom: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The sender for the Twilio service.'),
      twilioSid: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The SID for the Twilio service.'),
      twilioToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The token for the Twilio service. Stored in encrypted format.'),
    }),
  )
  .output(TransportTwilioGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportTwilioId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-twilio/{id}',
    tags: ['TransportTwilio'],
    summary: 'Removes the TransportTwilio resource.',
    description: 'Removes the TransportTwilio resource.',
    successStatus: 204,
    successDescription: 'TransportTwilio resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportTwitter = os
  .route({
    method: 'GET',
    path: '/api/transport-twitter',
    tags: ['TransportTwitter'],
    summary: 'Retrieves the collection of TransportTwitter resources.',
    description: 'Retrieves the collection of TransportTwitter resources.',
    successDescription: 'TransportTwitter collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportTwitterGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportTwitter = os
  .route({
    method: 'POST',
    path: '/api/transport-twitter',
    tags: ['TransportTwitter'],
    summary: 'Creates a TransportTwitter resource.',
    description: 'Creates a TransportTwitter resource.',
    successStatus: 201,
    successDescription: 'TransportTwitter resource created',
  })
  .input(TransportTwitterPostSchema)
  .output(TransportTwitterGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportTwitterId = os
  .route({
    method: 'GET',
    path: '/api/transport-twitter/{id}',
    tags: ['TransportTwitter'],
    summary: 'Retrieves a TransportTwitter resource.',
    description: 'Retrieves a TransportTwitter resource.',
    successDescription: 'TransportTwitter resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportTwitterGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportTwitterId = os
  .route({
    method: 'PUT',
    path: '/api/transport-twitter/{id}',
    tags: ['TransportTwitter'],
    summary: 'Replaces the TransportTwitter resource.',
    description: 'Replaces the TransportTwitter resource.',
    successDescription: 'TransportTwitter resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
      twitterAccessToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The access token for the Twitter service. Stored in encrypted format.'),
    }),
  )
  .output(TransportTwitterGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportTwitterId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-twitter/{id}',
    tags: ['TransportTwitter'],
    summary: 'Removes the TransportTwitter resource.',
    description: 'Removes the TransportTwitter resource.',
    successStatus: 204,
    successDescription: 'TransportTwitter resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportVonage = os
  .route({
    method: 'GET',
    path: '/api/transport-vonage',
    tags: ['TransportVonage'],
    summary: 'Retrieves the collection of TransportVonage resources.',
    description: 'Retrieves the collection of TransportVonage resources.',
    successDescription: 'TransportVonage collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportVonageGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportVonage = os
  .route({
    method: 'POST',
    path: '/api/transport-vonage',
    tags: ['TransportVonage'],
    summary: 'Creates a TransportVonage resource.',
    description: 'Creates a TransportVonage resource.',
    successStatus: 201,
    successDescription: 'TransportVonage resource created',
  })
  .input(TransportVonagePostSchema)
  .output(TransportVonageGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportVonageId = os
  .route({
    method: 'GET',
    path: '/api/transport-vonage/{id}',
    tags: ['TransportVonage'],
    summary: 'Retrieves a TransportVonage resource.',
    description: 'Retrieves a TransportVonage resource.',
    successDescription: 'TransportVonage resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportVonageGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportVonageId = os
  .route({
    method: 'PUT',
    path: '/api/transport-vonage/{id}',
    tags: ['TransportVonage'],
    summary: 'Replaces the TransportVonage resource.',
    description: 'Replaces the TransportVonage resource.',
    successDescription: 'TransportVonage resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
      vonageFrom: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The sender for the Vonage service.'),
      vonageKey: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The key for the Vonage service.'),
      vonageSecret: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The secret for the Vonage service. Stored in encrypted format.'),
    }),
  )
  .output(TransportVonageGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportVonageId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-vonage/{id}',
    tags: ['TransportVonage'],
    summary: 'Removes the TransportVonage resource.',
    description: 'Removes the TransportVonage resource.',
    successStatus: 204,
    successDescription: 'TransportVonage resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportWebhook = os
  .route({
    method: 'GET',
    path: '/api/transport-webhook',
    tags: ['TransportWebhook'],
    summary: 'Retrieves the collection of TransportWebhook resources.',
    description: 'Retrieves the collection of TransportWebhook resources.',
    successDescription: 'TransportWebhook collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportWebhookGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportWebhook = os
  .route({
    method: 'POST',
    path: '/api/transport-webhook',
    tags: ['TransportWebhook'],
    summary: 'Creates a TransportWebhook resource.',
    description: 'Creates a TransportWebhook resource.',
    successStatus: 201,
    successDescription: 'TransportWebhook resource created',
  })
  .input(TransportWebhookPostSchema)
  .output(TransportWebhookGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportWebhookId = os
  .route({
    method: 'GET',
    path: '/api/transport-webhook/{id}',
    tags: ['TransportWebhook'],
    summary: 'Retrieves a TransportWebhook resource.',
    description: 'Retrieves a TransportWebhook resource.',
    successDescription: 'TransportWebhook resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportWebhookGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportWebhookId = os
  .route({
    method: 'PUT',
    path: '/api/transport-webhook/{id}',
    tags: ['TransportWebhook'],
    summary: 'Replaces the TransportWebhook resource.',
    description: 'Replaces the TransportWebhook resource.',
    successDescription: 'TransportWebhook resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      httpMethodCode: type('string').describe('The HTTP request method that must be used.'),
      'mustBeEncryptedValue?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe(
          'An optional and arbitrary secret value that must be stored in encrypted format, such as an access token. In the webhookUrl and/or webhookHeaders fields, use the special ENCRYPTED_VALUE placeholder (must be uppercase), which we will replace with the decrypted secret value when using the transport.',
        ),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
      'webhookHeaders?': type('string[] | null').describe(
        'The HTTP request headers, if any, for the Webhook service. To use the encrypted value:  E.g., Authorization: Bearer ENCRYPTED_VALUE.',
      ),
      webhookUrl: type(
        type('string.url').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The URL for the Webhook service.'),
    }),
  )
  .output(TransportWebhookGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportWebhookId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-webhook/{id}',
    tags: ['TransportWebhook'],
    summary: 'Removes the TransportWebhook resource.',
    description: 'Removes the TransportWebhook resource.',
    successStatus: 204,
    successDescription: 'TransportWebhook resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportYunpian = os
  .route({
    method: 'GET',
    path: '/api/transport-yunpian',
    tags: ['TransportYunpian'],
    summary: 'Retrieves the collection of TransportYunpian resources.',
    description: 'Retrieves the collection of TransportYunpian resources.',
    successDescription: 'TransportYunpian collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportYunpianGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportYunpian = os
  .route({
    method: 'POST',
    path: '/api/transport-yunpian',
    tags: ['TransportYunpian'],
    summary: 'Creates a TransportYunpian resource.',
    description: 'Creates a TransportYunpian resource.',
    successStatus: 201,
    successDescription: 'TransportYunpian resource created',
  })
  .input(TransportYunpianPostSchema)
  .output(TransportYunpianGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportYunpianId = os
  .route({
    method: 'GET',
    path: '/api/transport-yunpian/{id}',
    tags: ['TransportYunpian'],
    summary: 'Retrieves a TransportYunpian resource.',
    description: 'Retrieves a TransportYunpian resource.',
    successDescription: 'TransportYunpian resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportYunpianGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportYunpianId = os
  .route({
    method: 'PUT',
    path: '/api/transport-yunpian/{id}',
    tags: ['TransportYunpian'],
    summary: 'Replaces the TransportYunpian resource.',
    description: 'Replaces the TransportYunpian resource.',
    successDescription: 'TransportYunpian resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
      yunpianApiKey: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The API key for the Yunpian service. Stored in encrypted format.'),
    }),
  )
  .output(TransportYunpianGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportYunpianId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-yunpian/{id}',
    tags: ['TransportYunpian'],
    summary: 'Removes the TransportYunpian resource.',
    description: 'Removes the TransportYunpian resource.',
    successStatus: 204,
    successDescription: 'TransportYunpian resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportZendesk = os
  .route({
    method: 'GET',
    path: '/api/transport-zendesk',
    tags: ['TransportZendesk'],
    summary: 'Retrieves the collection of TransportZendesk resources.',
    description: 'Retrieves the collection of TransportZendesk resources.',
    successDescription: 'TransportZendesk collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportZendeskGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportZendesk = os
  .route({
    method: 'POST',
    path: '/api/transport-zendesk',
    tags: ['TransportZendesk'],
    summary: 'Creates a TransportZendesk resource.',
    description: 'Creates a TransportZendesk resource.',
    successStatus: 201,
    successDescription: 'TransportZendesk resource created',
  })
  .input(TransportZendeskPostSchema)
  .output(TransportZendeskGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportZendeskId = os
  .route({
    method: 'GET',
    path: '/api/transport-zendesk/{id}',
    tags: ['TransportZendesk'],
    summary: 'Retrieves a TransportZendesk resource.',
    description: 'Retrieves a TransportZendesk resource.',
    successDescription: 'TransportZendesk resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportZendeskGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportZendeskId = os
  .route({
    method: 'PUT',
    path: '/api/transport-zendesk/{id}',
    tags: ['TransportZendesk'],
    summary: 'Replaces the TransportZendesk resource.',
    description: 'Replaces the TransportZendesk resource.',
    successDescription: 'TransportZendesk resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
      zendeskEmail: type(
        type('string.email').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The login email address for the Zendesk service.'),
      zendeskHost: type(
        type(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ).narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      )
        .or('null')
        .describe('The host name for the Zendesk service (domain.zendesk.com).'),
      zendeskToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The token for the Zendesk service. Stored in encrypted format.'),
    }),
  )
  .output(TransportZendeskGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportZendeskId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-zendesk/{id}',
    tags: ['TransportZendesk'],
    summary: 'Removes the TransportZendesk resource.',
    description: 'Removes the TransportZendesk resource.',
    successStatus: 204,
    successDescription: 'TransportZendesk resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportZulip = os
  .route({
    method: 'GET',
    path: '/api/transport-zulip',
    tags: ['TransportZulip'],
    summary: 'Retrieves the collection of TransportZulip resources.',
    description: 'Retrieves the collection of TransportZulip resources.',
    successDescription: 'TransportZulip collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'dataSegmentCode?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'dataSegmentCode[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'partition?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'partition[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TransportZulipGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTransportZulip = os
  .route({
    method: 'POST',
    path: '/api/transport-zulip',
    tags: ['TransportZulip'],
    summary: 'Creates a TransportZulip resource.',
    description: 'Creates a TransportZulip resource.',
    successStatus: 201,
    successDescription: 'TransportZulip resource created',
  })
  .input(TransportZulipPostSchema)
  .output(TransportZulipGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransportZulipId = os
  .route({
    method: 'GET',
    path: '/api/transport-zulip/{id}',
    tags: ['TransportZulip'],
    summary: 'Retrieves a TransportZulip resource.',
    description: 'Retrieves a TransportZulip resource.',
    successDescription: 'TransportZulip resource',
  })
  .input(type({ id: type('string') }))
  .output(TransportZulipGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTransportZulipId = os
  .route({
    method: 'PUT',
    path: '/api/transport-zulip/{id}',
    tags: ['TransportZulip'],
    summary: 'Replaces the TransportZulip resource.',
    description: 'Replaces the TransportZulip resource.',
    successDescription: 'TransportZulip resource updated',
  })
  .input(
    type({
      id: type('string'),
      'dataSegmentCode?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
      transportName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the transport.'),
      zulipChannel: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The channel for the Zulip service.'),
      zulipEmail: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The email for the Zulip service.'),
      zulipHost: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The host for the Zulip service.'),
      zulipToken: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      )
        .or('null')
        .describe('The token for the Zulip service. Stored in encrypted format.'),
    }),
  )
  .output(TransportZulipGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTransportZulipId = os
  .route({
    method: 'DELETE',
    path: '/api/transport-zulip/{id}',
    tags: ['TransportZulip'],
    summary: 'Removes the TransportZulip resource.',
    description: 'Removes the TransportZulip resource.',
    successStatus: 204,
    successDescription: 'TransportZulip resource deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserAccount = os
  .route({
    method: 'GET',
    path: '/api/user-account',
    tags: ['UserAccount'],
    summary: 'Retrieves the collection of UserAccount resources.',
    description: 'Retrieves the collection of UserAccount resources.',
    successDescription: 'UserAccount collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(UserAccountGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserAccountLevelCode = os
  .route({
    method: 'GET',
    path: '/api/user-account-level-code',
    tags: ['UserAccountLevelCode'],
    summary: 'Retrieves the collection of UserAccountLevelCode resources.',
    description: 'Retrieves the collection of UserAccountLevelCode resources.',
    successDescription: 'UserAccountLevelCode collection',
  })
  .input(
    type({
      'page?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'properties[]?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(UserAccountLevelCodeGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserAccountLevelCodeId = os
  .route({
    method: 'GET',
    path: '/api/user-account-level-code/{id}',
    tags: ['UserAccountLevelCode'],
    summary: 'Retrieves a UserAccountLevelCode resource.',
    description: 'Retrieves a UserAccountLevelCode resource.',
    successDescription: 'UserAccountLevelCode resource',
  })
  .input(type({ id: type('string') }))
  .output(UserAccountLevelCodeGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserAccountId = os
  .route({
    method: 'GET',
    path: '/api/user-account/{id}',
    tags: ['UserAccount'],
    summary: 'Retrieves a UserAccount resource.',
    description: 'Retrieves a UserAccount resource.',
    successDescription: 'UserAccount resource',
  })
  .input(type({ id: type('string') }))
  .output(UserAccountGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiUserAccountId = os
  .route({
    method: 'PUT',
    path: '/api/user-account/{id}',
    tags: ['UserAccount'],
    summary: 'Replaces the UserAccount resource.',
    description: 'Replaces the UserAccount resource.',
    successDescription: 'UserAccount resource updated',
  })
  .input(
    type({
      id: type('string'),
      'creditsOveragePercentTripSwitch?': type(
        'number.integer >= 1 & number.integer <= 1000 | null',
      ).describe(
        "If the credits consumed in the billing period are this percentage above the account plan's included credits, cease further consumption of credits until the end of the billing period. Any integer between 1 and 1,000. Optional. Leave blank for no limit.",
      ),
    }),
  )
  .output(UserAccountGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
