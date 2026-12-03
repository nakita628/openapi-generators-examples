import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAlertLog: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        monitor: v.optional(v.string()),
        'monitor[]': v.optional(v.array(v.string())),
        alertService: v.optional(v.string()),
        'alertService[]': v.optional(v.array(v.string())),
        alertLogStatusCode: v.optional(v.string()),
        'alertLogStatusCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(AlertLogGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlertLogStatusCode: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(AlertLogStatusCodeGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlertLogStatusCodeId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AlertLogStatusCodeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlertLogId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AlertLogGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlertService: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(AlertServiceGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAlertService: t.procedure
    .input(AlertServicePostSchema)
    .output(AlertServiceGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlertServiceTransportCode: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(AlertServiceTransportCodeGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlertServiceTransportCodeId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AlertServiceTransportCodeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlertServiceId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AlertServiceGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAlertServiceId: t.procedure
    .input(
      v.object({
        id: v.string(),
        alertServiceName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the alert service. Max 255 characters.'),
        ),
        alertServiceNotes: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(10000))),
            v.description(
              'Notes about the alert service. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
            ),
          ),
        ),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        mediaObjects: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Media objects that must be sent with each alert. Only applicable when you use your own email alert services.',
            ),
          ),
        ),
        recipientEmailAddress: v.pipe(
          v.nullable(v.pipe(v.string(), v.email(), v.maxCodePoints(255))),
          v.description('The email address where alerts will be sent.'),
          v.metadata({ externalDocs: { url: 'https://schema.org/email' } }),
        ),
        recipientPhoneNumber: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description(
            'The phone number where alerts will be sent. Ensure that the number format complies with the external transport service that will send the alert.',
          ),
        ),
        transportAlerta: v.optional(v.nullable(v.string())),
        transportAllMySms: v.optional(v.nullable(v.string())),
        transportAmazonSns: v.optional(v.nullable(v.string())),
        transportBandwidth: v.optional(v.nullable(v.string())),
        transportChatwork: v.optional(v.nullable(v.string())),
        transportClickSend: v.optional(v.nullable(v.string())),
        transportClickatell: v.optional(v.nullable(v.string())),
        transportContactEveryone: v.optional(v.nullable(v.string())),
        transportDiscord: v.optional(v.nullable(v.string())),
        transportEmail: v.optional(v.nullable(v.string())),
        transportEngagespot: v.optional(v.nullable(v.string())),
        transportEsendex: v.optional(v.nullable(v.string())),
        transportExpo: v.optional(v.nullable(v.string())),
        transportFirebase: v.optional(v.nullable(v.string())),
        transportFortySixElks: v.optional(v.nullable(v.string())),
        transportFreeMobile: v.optional(v.nullable(v.string())),
        transportFreshdesk: v.optional(v.nullable(v.string())),
        transportGatewayApi: v.optional(v.nullable(v.string())),
        transportGitter: v.optional(v.nullable(v.string())),
        transportGoogleChat: v.optional(v.nullable(v.string())),
        transportGotify: v.optional(v.nullable(v.string())),
        transportHelpScout: v.optional(v.nullable(v.string())),
        transportInfobip: v.optional(v.nullable(v.string())),
        transportIqsms: v.optional(v.nullable(v.string())),
        transportKazInfoTeh: v.optional(v.nullable(v.string())),
        transportLightSms: v.optional(v.nullable(v.string())),
        transportLineNotify: v.optional(v.nullable(v.string())),
        transportLinkedIn: v.optional(v.nullable(v.string())),
        transportMailjet: v.optional(v.nullable(v.string())),
        transportMastodon: v.optional(v.nullable(v.string())),
        transportMattermost: v.optional(v.nullable(v.string())),
        transportMercure: v.optional(v.nullable(v.string())),
        transportMessageBird: v.optional(v.nullable(v.string())),
        transportMessageMedia: v.optional(v.nullable(v.string())),
        transportMicrosoftTeams: v.optional(v.nullable(v.string())),
        transportMobyt: v.optional(v.nullable(v.string())),
        transportOctopush: v.optional(v.nullable(v.string())),
        transportOneSignal: v.optional(v.nullable(v.string())),
        transportOpsgenie: v.optional(v.nullable(v.string())),
        transportOrangeSms: v.optional(v.nullable(v.string())),
        transportOvhCloud: v.optional(v.nullable(v.string())),
        transportPagerDuty: v.optional(v.nullable(v.string())),
        transportPagerTree: v.optional(v.nullable(v.string())),
        transportPlivo: v.optional(v.nullable(v.string())),
        transportPushbullet: v.optional(v.nullable(v.string())),
        transportPushover: v.optional(v.nullable(v.string())),
        transportPushy: v.optional(v.nullable(v.string())),
        transportRingCentral: v.optional(v.nullable(v.string())),
        transportRocketChat: v.optional(v.nullable(v.string())),
        transportSendberry: v.optional(v.nullable(v.string())),
        transportSendinblue: v.optional(v.nullable(v.string())),
        transportSimpleTextin: v.optional(v.nullable(v.string())),
        transportSinch: v.optional(v.nullable(v.string())),
        transportSlack: v.optional(v.nullable(v.string())),
        transportSms77: v.optional(v.nullable(v.string())),
        transportSmsBiuras: v.optional(v.nullable(v.string())),
        transportSmsFactor: v.optional(v.nullable(v.string())),
        transportSmsapi: v.optional(v.nullable(v.string())),
        transportSmsc: v.optional(v.nullable(v.string())),
        transportSmsmode: v.optional(v.nullable(v.string())),
        transportSpotHit: v.optional(v.nullable(v.string())),
        transportTelegram: v.optional(v.nullable(v.string())),
        transportTelnyx: v.optional(v.nullable(v.string())),
        transportTermii: v.optional(v.nullable(v.string())),
        transportTrello: v.optional(v.nullable(v.string())),
        transportTurboSms: v.optional(v.nullable(v.string())),
        transportTwilio: v.optional(v.nullable(v.string())),
        transportTwitter: v.optional(v.nullable(v.string())),
        transportVonage: v.optional(v.nullable(v.string())),
        transportWebhook: v.optional(v.nullable(v.string())),
        transportYunpian: v.optional(v.nullable(v.string())),
        transportZendesk: v.optional(v.nullable(v.string())),
        transportZulip: v.optional(v.nullable(v.string())),
      }),
    )
    .output(AlertServiceGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAlertServiceId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiCreditsConsumption: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(CreditsConsumptionGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCreditsConsumptionId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(CreditsConsumptionGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHttpMethodCode: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(HttpMethodCodeGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHttpMethodCodeId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(HttpMethodCodeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMediaObject: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(MediaObjectGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMediaObject: t.procedure.output(MediaObjectGetSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiMediaObjectId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(MediaObjectGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMediaObjectId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiMonitor: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(MonitorGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMonitor: t.procedure
    .input(MonitorPostSchema)
    .output(MonitorGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonitorStatusCode: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(MonitorStatusCodeGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonitorStatusCodeId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(MonitorStatusCodeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonitorStatusLog: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        monitor: v.optional(v.string()),
        'monitor[]': v.optional(v.array(v.string())),
        monitorStatusCode: v.optional(v.string()),
        'monitorStatusCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(MonitorStatusLogGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonitorStatusLogId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(MonitorStatusLogGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonitorTypeCode: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(MonitorTypeCodeGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonitorTypeCodeId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(MonitorTypeCodeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonitorId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(MonitorGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiMonitorId: t.procedure
    .input(
      v.object({
        id: v.string(),
        alertPayloadExtended: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(2100000))),
            v.description(
              'Payload that must be sent in the body of each alert when you use your own email or webhook alert services. This is the body for email alerts and the request body for webhook alerts. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 2 MB characters.',
            ),
          ),
        ),
        alertPayloadShort: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.description(
              'Payload that must be sent in the body of each alert when you use your own short message alert services. This also serves as the subject for email alerts. Not used for webhooks. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 100 characters.',
            ),
          ),
        ),
        alertServices: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The alert services that are related to this resource.'),
          ),
        ),
        allowUnauthenticatedPings: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates that the monitor will accept pings that are not OAuth authenticated.',
            ),
          ),
        ),
        contentCheckMustNotExist: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates that the Web Content monitor must verify the absence of the text or the Xpath node, and dispatch an alert if it is present. The default behavior is to verify the presence of the text or the Xpath node, and dispatch an alert if it is absent.',
            ),
          ),
        ),
        contentCheckText: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The text (case-insensitive) that must or must not be present at the contentCheckUrl. If contentCheckXpathFilter is supplied, then the only the text within that nodes is evaluated, otherwise text on the entire web page is evaluated.',
            ),
          ),
        ),
        contentCheckUrl: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.url())),
            v.description(
              'The URL that the Web Content monitor type must evaluate for the specified conditions.',
            ),
            v.metadata({ externalDocs: { url: 'https://schema.org/url' } }),
          ),
        ),
        contentCheckXpathFilter: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The Xpath filter (<a href="https://en.wikipedia.org/wiki/XPath">Xpath</a>, <a href="https://devhints.io/xpath">Xpath Cheatsheet</a>) that selects a specific node in the HTML of the target web page. If contentCheckText is supplied, then only the text within the selected node is evaluated. If contentCheckText is left empty, then the presence or the absence of the selected node is evaluated.',
            ),
          ),
        ),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        graceSeconds: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The number of grace seconds after expiry of the time when the next ping was expected, before raising an alert. The number of grace seconds to allow before classifying a Measured Monitor task duration as an anomaly.',
            ),
          ),
        ),
        intervalDays: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
            v.description(
              'The number of days in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
            ),
          ),
        ),
        intervalHours: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
            v.description(
              'The number of hours in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
            ),
          ),
        ),
        intervalMinutes: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
            v.description(
              'The number of minutes in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
            ),
          ),
        ),
        intervalMonths: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
            v.description(
              'The number of months in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
            ),
          ),
        ),
        intervalSeconds: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
            v.description(
              'The number of seconds in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
            ),
          ),
        ),
        intervalYears: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
            v.description(
              'The number of years in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
            ),
          ),
        ),
        isMonitorPaused: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates that the monitor is paused and will not send alerts.'),
          ),
        ),
        monitorName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the monitor. Max 255 characters.'),
        ),
        monitorNotes: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(10000))),
            v.description(
              'Notes about the monitor. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
            ),
          ),
        ),
        publicDescription: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(10000))),
            v.description(
              'A text description of the monitor that is accessible to unauthenticated users that receive an alert from the monitor. Formatting using Markdown is allowed. HTML will be removed.',
            ),
          ),
        ),
        startMonitorAt: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'When to start the Regular Interval type monitor or Heartbeat type monitor, or when to send the first alert of the Scheduled Repeatable Alert monitor. Cannot be blank for a Regular Interval, Heartbeat, or Scheduled Repeatable Alert type monitor, must be blank for other monitors types. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored.',
            ),
          ),
        ),
        timezoneCode: v.pipe(
          v.string(),
          v.description(
            'The timezone of the monitor. Dates and times in alerts and reports will be in this time zone.',
          ),
        ),
        webResponseSecondsLimit: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
            v.description(
              'The time in seconds that the Web Response monitor type must allow for the web page to respond.',
            ),
          ),
        ),
        webResponseUrl: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.url())),
            v.description(
              'The URL that the Web Response monitor type must evaluate for the specified conditions.',
            ),
            v.metadata({ externalDocs: { url: 'https://schema.org/url' } }),
          ),
        ),
      }),
    )
    .output(MonitorGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMonitorId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPartition: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(PartitionGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPartition: t.procedure
    .input(PartitionPostSchema)
    .output(PartitionGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPartitionId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(PartitionGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPartitionId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        partitionName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the partition. Max 255 characters.'),
        ),
        partitionNotes: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(10000))),
            v.description(
              'Notes about the partition. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
            ),
          ),
        ),
      }),
    )
    .output(PartitionGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPartitionId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPing: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        monitor: v.optional(v.string()),
        'monitor[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(PingGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPing: t.procedure
    .input(PingPostSchema)
    .output(PingGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPingMethodCode: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(PingMethodCodeGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPingMethodCodeId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(PingMethodCodeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPingId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(PingGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamInvitation: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        inviteeEmail: v.optional(v.string()),
        'inviteeEmail[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TeamInvitationGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTeamInvitation: t.procedure
    .input(TeamInvitationPostSchema)
    .output(TeamInvitationGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamInvitationId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TeamInvitationGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTeamInvitationId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTeamMember: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        userAccount: v.optional(v.string()),
        'userAccount[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TeamMemberGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamMemberRoleCode: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TeamMemberRoleCodeGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamMemberRoleCodeId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TeamMemberRoleCodeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamMemberId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TeamMemberGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTeamMemberId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        teamMemberRoleCode: v.pipe(
          v.nullable(v.string()),
          v.description('The role of the team member on the team.'),
        ),
      }),
    )
    .output(TeamMemberGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTeamMemberId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTimezoneCode: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TimezoneCodeGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTimezoneCodeId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TimezoneCodeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportAlerta: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportAlertaGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportAlerta: t.procedure
    .input(TransportAlertaPostSchema)
    .output(TransportAlertaGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportAlertaId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportAlertaGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportAlertaId: t.procedure
    .input(
      v.object({
        id: v.string(),
        alertaApiKey: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The API key for the Alerta service.'),
        ),
        alertaCorrelate: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description(
              'The comma-separated list of related event names for the Alerta service.',
            ),
          ),
        ),
        alertaEnvironment: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The environment value for the Alerta service.'),
          ),
        ),
        alertaEvent: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The event value for the Alerta service.'),
        ),
        alertaGroup: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The group value for the Alerta service.'),
          ),
        ),
        alertaHost: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
              ),
            ),
          ),
          v.description('The host name for the Alerta service (omit the "https://" part).'),
        ),
        alertaOrigin: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The origin value for the Alerta service.'),
          ),
        ),
        alertaResource: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The resource value for the Alerta service.'),
        ),
        alertaService: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The comma-separated list of affected services for the Alerta service.'),
          ),
        ),
        alertaSeverity: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The severity value for the Alerta service.'),
          ),
        ),
        alertaStatus: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The status value for the Alerta service.'),
          ),
        ),
        alertaTags: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The comma-separated list of tags for the Alerta service.'),
          ),
        ),
        alertaType: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The type value for the Alerta service.'),
          ),
        ),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportAlertaGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportAlertaId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportAllMySms: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportAllMySmsGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportAllMySms: t.procedure
    .input(TransportAllMySmsPostSchema)
    .output(TransportAllMySmsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportAllMySmsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportAllMySmsGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportAllMySmsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        allMySmsApiKey: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The API key for the Allmysms service. Stored in encrypted format.'),
        ),
        allMySmsFrom: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The sender value (default 36180) for the Allmysms service.'),
          ),
        ),
        allMySmsLogin: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The login credential for the Allmysms service.'),
        ),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportAllMySmsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportAllMySmsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportAmazonSns: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportAmazonSnsGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportAmazonSns: t.procedure
    .input(TransportAmazonSnsPostSchema)
    .output(TransportAmazonSnsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportAmazonSnsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportAmazonSnsGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportAmazonSnsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        amazonSnsAccessKey: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The access key for the Amazon SNS service.'),
        ),
        amazonSnsRegion: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The region for the Amazon SNS service.'),
        ),
        amazonSnsSecretKey: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The secret key for the Amazon SNS service. Stored in encrypted format.'),
        ),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportAmazonSnsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportAmazonSnsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportBandwidth: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportBandwidthGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportBandwidth: t.procedure
    .input(TransportBandwidthPostSchema)
    .output(TransportBandwidthGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportBandwidthId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportBandwidthGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportBandwidthId: t.procedure
    .input(
      v.object({
        id: v.string(),
        bandwidthAccountId: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The account ID value for the Bandwidth service.'),
        ),
        bandwidthApplicationId: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The application ID value for the Bandwidth service.'),
        ),
        bandwidthFrom: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The from value for the Bandwidth service.'),
        ),
        bandwidthPassword: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The password for the Bandwidth service. Stored in encrypted format.'),
        ),
        bandwidthUsername: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The username for the Bandwidth service.'),
        ),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportBandwidthGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportBandwidthId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportChatwork: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportChatworkGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportChatwork: t.procedure
    .input(TransportChatworkPostSchema)
    .output(TransportChatworkGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportChatworkId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportChatworkGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportChatworkId: t.procedure
    .input(
      v.object({
        id: v.string(),
        chatworkApiToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The API token for the Chatwork service. Stored in encrypted format.'),
        ),
        chatworkRoomId: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The room ID for the Chatwork service.'),
        ),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportChatworkGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportChatworkId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportClickSend: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportClickSendGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportClickSend: t.procedure
    .input(TransportClickSendPostSchema)
    .output(TransportClickSendGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportClickSendId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportClickSendGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportClickSendId: t.procedure
    .input(
      v.object({
        id: v.string(),
        clickSendApiKey: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The API key for the ClickSend service. Stored in encrypted format.'),
        ),
        clickSendApiUsername: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The API username for the ClickSend service.'),
        ),
        clickSendFrom: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The from value for the ClickSend service.'),
          ),
        ),
        clickSendFromEmail: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.email(), v.maxCodePoints(255))),
            v.description(
              'The from email value where replies must be emailed for the ClickSend service.',
            ),
            v.metadata({ externalDocs: { url: 'https://schema.org/email' } }),
          ),
        ),
        clickSendListId: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The recipient list ID value for the ClickSend service.'),
          ),
        ),
        clickSendSource: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The source method of sending value for the ClickSend service.'),
          ),
        ),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportClickSendGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportClickSendId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportClickatell: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportClickatellGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportClickatell: t.procedure
    .input(TransportClickatellPostSchema)
    .output(TransportClickatellGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportClickatellId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportClickatellGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportClickatellId: t.procedure
    .input(
      v.object({
        id: v.string(),
        clickatellAccessToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The access token for the Clickatell service. Stored in encrypted format.'),
        ),
        clickatellFrom: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The from value for the Clickatell service.'),
        ),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportClickatellGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportClickatellId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportContactEveryone: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportContactEveryoneGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportContactEveryone: t.procedure
    .input(TransportContactEveryonePostSchema)
    .output(TransportContactEveryoneGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportContactEveryoneId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportContactEveryoneGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportContactEveryoneId: t.procedure
    .input(
      v.object({
        id: v.string(),
        contactEveryoneCategory: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description(
              'The label of the category that will be displayed in the external service event logs of the ContactEveryone service.',
            ),
          ),
        ),
        contactEveryoneDiffusionName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description(
              'The label of the diffusion that will be displayed in the external service event logs of the ContactEveryone service.',
            ),
          ),
        ),
        contactEveryoneToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The token for the Contact Everyone service. Stored in encrypted format.'),
        ),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportContactEveryoneGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportContactEveryoneId: t.procedure
    .input(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportDiscord: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportDiscordGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportDiscord: t.procedure
    .input(TransportDiscordPostSchema)
    .output(TransportDiscordGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportDiscordId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportDiscordGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportDiscordId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        discordToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The token for the Discord service. Stored in encrypted format.'),
        ),
        discordWebhookId: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The webhook ID for the Discord service.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportDiscordGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportDiscordId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportEmail: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportEmailGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportEmail: t.procedure
    .input(TransportEmailPostSchema)
    .output(TransportEmailGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportEmailId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportEmailGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportEmailId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        emailFromAddress: v.pipe(
          v.nullable(v.pipe(v.string(), v.email(), v.maxCodePoints(255))),
          v.description('The sender email address for the SMTP Email service.'),
          v.metadata({ externalDocs: { url: 'https://schema.org/email' } }),
        ),
        emailFromName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The sender name for the SMTP Email service.'),
        ),
        emailPassword: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The password for the SMTP Email service. Stored in encrypted format.'),
        ),
        emailPort: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.gtValue(0))),
          v.description('The port for the SMTP Email service.'),
        ),
        emailServer: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The server for the SMTP Email service.'),
        ),
        emailUsername: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The username for the SMTP Email service.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportEmailGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportEmailId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportEngagespot: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportEngagespotGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportEngagespot: t.procedure
    .input(TransportEngagespotPostSchema)
    .output(TransportEngagespotGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportEngagespotId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportEngagespotGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportEngagespotId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        engagespotApiKey: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The API key for the EngageSpot service. Stored in encrypted format.'),
        ),
        engagespotCampaignName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The campaign name for the EngageSpot service.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportEngagespotGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportEngagespotId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportEsendex: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportEsendexGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportEsendex: t.procedure
    .input(TransportEsendexPostSchema)
    .output(TransportEsendexGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportEsendexId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportEsendexGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportEsendexId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        esendexAccountReference: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description(
            'The account reference that the message should be sent from for the Esendex service.',
          ),
        ),
        esendexFrom: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description(
            'The alphanumeric originator for the message to appear to originate from for the Esendex service.',
          ),
        ),
        esendexPassword: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The API password for the Esendex service. Stored in encrypted format.'),
        ),
        esendexUsername: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The account email for the Esendex service.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportEsendexGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportEsendexId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportExpo: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportExpoGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportExpo: t.procedure
    .input(TransportExpoPostSchema)
    .output(TransportExpoGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportExpoId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportExpoGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportExpoId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        expoToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The token for the Expo service. Stored in encrypted format.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportExpoGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportExpoId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportFirebase: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportFirebaseGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportFirebase: t.procedure
    .input(TransportFirebasePostSchema)
    .output(TransportFirebaseGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportFirebaseId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportFirebaseGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportFirebaseId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        firebasePassword: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The password for the Firebase service. Stored in encrypted format.'),
        ),
        firebaseUsername: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The username for the Firebase service.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportFirebaseGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportFirebaseId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportFortySixElks: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportFortySixElksGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportFortySixElks: t.procedure
    .input(TransportFortySixElksPostSchema)
    .output(TransportFortySixElksGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportFortySixElksId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportFortySixElksGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportFortySixElksId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        fortySixElksApiPassword: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The API password for the 46elks service. Stored in encrypted format.'),
        ),
        fortySixElksApiUsername: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The API username for the 46elks service.'),
        ),
        fortySixElksFrom: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description(
            'The alphanumeric originator for the message to appear to originate from for the 46elks service.',
          ),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportFortySixElksGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportFortySixElksId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportFreeMobile: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportFreeMobileGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportFreeMobile: t.procedure
    .input(TransportFreeMobilePostSchema)
    .output(TransportFreeMobileGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportFreeMobileId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportFreeMobileGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportFreeMobileId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        freeMobileApiKey: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The API key for the Free Mobile service. Stored in encrypted format.'),
        ),
        freeMobileLogin: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The login for the Free Mobile service.'),
        ),
        freeMobilePhone: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The phone number for the Free Mobile service.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportFreeMobileGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportFreeMobileId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportFreshdesk: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportFreshdeskGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportFreshdesk: t.procedure
    .input(TransportFreshdeskPostSchema)
    .output(TransportFreshdeskGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportFreshdeskId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportFreshdeskGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportFreshdeskId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        freshdeskApiKey: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The API key for the Freshdesk service. Stored in encrypted format.'),
        ),
        freshdeskEmail: v.pipe(
          v.nullable(v.pipe(v.string(), v.email(), v.maxCodePoints(255))),
          v.description('The requester email address for the Freshdesk service.'),
          v.metadata({ externalDocs: { url: 'https://schema.org/email' } }),
        ),
        freshdeskHost: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
              ),
              v.maxCodePoints(255),
            ),
          ),
          v.description('The host name for the Freshdesk service (domain.freshdesk.com).'),
        ),
        freshdeskPriority: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The ticket priority for the Freshdesk service.'),
          ),
        ),
        freshdeskType: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The ticket type for the Freshdesk service.'),
          ),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportFreshdeskGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportFreshdeskId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportGatewayApi: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportGatewayApiGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportGatewayApi: t.procedure
    .input(TransportGatewayApiPostSchema)
    .output(TransportGatewayApiGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportGatewayApiId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportGatewayApiGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportGatewayApiId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        gatewayApiFrom: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The sender name for the Gateway API service.'),
        ),
        gatewayApiToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The token for the Gateway API service. Stored in encrypted format.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportGatewayApiGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportGatewayApiId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportGitter: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportGitterGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportGitter: t.procedure
    .input(TransportGitterPostSchema)
    .output(TransportGitterGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportGitterId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportGitterGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportGitterId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        gitterRoomId: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The room ID for the Gitter service.'),
        ),
        gitterToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The token for the Gitter service. Stored in encrypted format.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportGitterGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportGitterId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportGoogleChat: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportGoogleChatGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportGoogleChat: t.procedure
    .input(TransportGoogleChatPostSchema)
    .output(TransportGoogleChatGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportGoogleChatId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportGoogleChatGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportGoogleChatId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        googleChatAccessKey: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The access key for the Google Chat service.'),
        ),
        googleChatAccessToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description(
            'The access token for the Google Chat service. Stored in encrypted format.',
          ),
        ),
        googleChatSpace: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The space name for the Google Chat service.'),
        ),
        googleChatThreadKey: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The optional thread key for the Google Chat service.'),
          ),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportGoogleChatGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportGoogleChatId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportGotify: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportGotifyGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportGotify: t.procedure
    .input(TransportGotifyPostSchema)
    .output(TransportGotifyGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportGotifyId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportGotifyGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportGotifyId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        gotifyApiUrl: v.pipe(
          v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(255))),
          v.description(
            'The API URL name for the Gotify service (https://example.com) - (do not include the path /message/createMessage).',
          ),
          v.metadata({ externalDocs: { url: 'https://schema.org/url' } }),
        ),
        gotifyAppToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The app token for the Gotify service. Stored in encrypted format.'),
        ),
        gotifyPriority: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The priority for the Gotify service.')),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportGotifyGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportGotifyId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportHelpScout: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportHelpScoutGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportHelpScout: t.procedure
    .input(TransportHelpScoutPostSchema)
    .output(TransportHelpScoutGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportHelpScoutId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportHelpScoutGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportHelpScoutId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        helpScoutCustomerEmail: v.pipe(
          v.nullable(v.pipe(v.string(), v.email(), v.maxCodePoints(255))),
          v.description('The requester customer email address for the HelpScout service.'),
          v.metadata({ externalDocs: { url: 'https://schema.org/email' } }),
        ),
        helpScoutMailboxId: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.gtValue(0))),
            v.description('The mailbox ID for the HelpScout service.'),
          ),
        ),
        helpScoutOauthToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The OAuth token for the HelpScout service. Stored in encrypted format.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportHelpScoutGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportHelpScoutId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportInfobip: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportInfobipGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportInfobip: t.procedure
    .input(TransportInfobipPostSchema)
    .output(TransportInfobipGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportInfobipId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportInfobipGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportInfobipId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        infobipAuthToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The auth token for the Infobip service. Stored in encrypted format.'),
        ),
        infobipFrom: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The sender value for the Infobip service.'),
        ),
        infobipHost: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The host for the Infobip service.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportInfobipGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportInfobipId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportIqsms: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportIqsmsGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportIqsms: t.procedure
    .input(TransportIqsmsPostSchema)
    .output(TransportIqsmsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportIqsmsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportIqsmsGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportIqsmsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        iqsmsFrom: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The sender value for the Iqsms service.'),
        ),
        iqsmsLogin: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The login for the Iqsms service.'),
        ),
        iqsmsPassword: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The password for the Iqsms service. Stored in encrypted format.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportIqsmsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportIqsmsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportKazInfoTeh: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportKazInfoTehGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportKazInfoTeh: t.procedure
    .input(TransportKazInfoTehPostSchema)
    .output(TransportKazInfoTehGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportKazInfoTehId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportKazInfoTehGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportKazInfoTehId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        kazInfoTehFrom: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The from value for the KazInfoTeh service.'),
        ),
        kazInfoTehPassword: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The password for the KazInfoTeh service. Stored in encrypted format.'),
        ),
        kazInfoTehUsername: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The username for the KazInfoTeh service.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportKazInfoTehGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportKazInfoTehId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportLightSms: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportLightSmsGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportLightSms: t.procedure
    .input(TransportLightSmsPostSchema)
    .output(TransportLightSmsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportLightSmsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportLightSmsGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportLightSmsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        lightSmsLogin: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The login for the LightSMS service.'),
        ),
        lightSmsPhone: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The sender phone number for the LightSMS service.'),
        ),
        lightSmsToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The token for the LightSMS service. Stored in encrypted format.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportLightSmsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportLightSmsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportLineNotify: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportLineNotifyGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportLineNotify: t.procedure
    .input(TransportLineNotifyPostSchema)
    .output(TransportLineNotifyGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportLineNotifyId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportLineNotifyGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportLineNotifyId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        lineNotifyAccessToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description(
            'The access token for the LINE Notify service. Stored in encrypted format.',
          ),
        ),
        lineNotifyStickerId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The sticker ID value for the LINE Notify service.'),
          ),
        ),
        lineNotifyStickerPackageId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The sticker package ID value for the LINE Notify service.'),
          ),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportLineNotifyGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportLineNotifyId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportLinkedIn: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportLinkedInGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportLinkedIn: t.procedure
    .input(TransportLinkedInPostSchema)
    .output(TransportLinkedInGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportLinkedInId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportLinkedInGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportLinkedInId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        linkedInToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The access token for the LinkedIn service. Stored in encrypted format.'),
        ),
        linkedInUserId: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The user ID for the LinkedIn service.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportLinkedInGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportLinkedInId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportMailjet: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportMailjetGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportMailjet: t.procedure
    .input(TransportMailjetPostSchema)
    .output(TransportMailjetGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMailjetId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportMailjetGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportMailjetId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        mailjetFrom: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The alphanumeric sender ID for the MailJet service.'),
        ),
        mailjetToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The SMS auth token for the MailJet service. Stored in encrypted format.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportMailjetGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportMailjetId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportMastodon: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportMastodonGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportMastodon: t.procedure
    .input(TransportMastodonPostSchema)
    .output(TransportMastodonGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMastodonId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportMastodonGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportMastodonId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        mastodonAccessToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The access token for the Mastodon service. Stored in encrypted format.'),
        ),
        mastodonHost: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
              ),
            ),
          ),
          v.description('The host name for the Mastodon service (omit the "https://" part).'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportMastodonGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportMastodonId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportMattermost: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportMattermostGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportMattermost: t.procedure
    .input(TransportMattermostPostSchema)
    .output(TransportMattermostGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMattermostId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportMattermostGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportMattermostId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        mattermostAccessToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The access token for the Mattermost service. Stored in encrypted format.'),
        ),
        mattermostChannel: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The default channel ID for the Mattermost service.'),
        ),
        mattermostHost: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The host for the Mattermost service.'),
        ),
        mattermostPath: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The optional path for the Mattermost service.'),
          ),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportMattermostGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportMattermostId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportMercure: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportMercureGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportMercure: t.procedure
    .input(TransportMercurePostSchema)
    .output(TransportMercureGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMercureId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportMercureGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportMercureId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        mercureHubJwtToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description(
            'The JWT token for the hub for the Mercure service. Stored in encrypted format.',
          ),
        ),
        mercureHubUrl: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(255))),
            v.description('The URL for the hub for the Mercure service.'),
            v.metadata({ externalDocs: { url: 'https://schema.org/url' } }),
          ),
        ),
        mercureTopic: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The optional topic for the Mercure service.'),
          ),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportMercureGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportMercureId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportMessageBird: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportMessageBirdGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportMessageBird: t.procedure
    .input(TransportMessageBirdPostSchema)
    .output(TransportMessageBirdGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMessageBirdId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportMessageBirdGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportMessageBirdId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        messageBirdFrom: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The sender value for the MessageBird service.'),
        ),
        messageBirdToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The token for the MessageBird service. Stored in encrypted format.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportMessageBirdGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportMessageBirdId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportMessageMedia: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportMessageMediaGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportMessageMedia: t.procedure
    .input(TransportMessageMediaPostSchema)
    .output(TransportMessageMediaGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMessageMediaId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportMessageMediaGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportMessageMediaId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        messageMediaApiKey: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The API key for the MessageMedia service.'),
        ),
        messageMediaApiSecret: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The API secret for the MessageMedia service. Stored in encrypted format.'),
        ),
        messageMediaFrom: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The optional registered sender ID for the MessageMedia service.'),
          ),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportMessageMediaGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportMessageMediaId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportMicrosoftTeams: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportMicrosoftTeamsGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportMicrosoftTeams: t.procedure
    .input(TransportMicrosoftTeamsPostSchema)
    .output(TransportMicrosoftTeamsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMicrosoftTeamsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportMicrosoftTeamsGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportMicrosoftTeamsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        microsoftTeamsPath: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description(
            "The path (has the following format: 'webhookb2/{uuid}@{uuid}/IncomingWebhook/{id}/{uuid}') for the Microsoft Teams service. Stored in encrypted format.",
          ),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportMicrosoftTeamsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportMicrosoftTeamsId: t.procedure
    .input(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMobyt: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportMobytGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportMobyt: t.procedure
    .input(TransportMobytPostSchema)
    .output(TransportMobytGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMobytId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportMobytGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportMobytId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        mobytAccessToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The access token for the Mobyt service. Stored in encrypted format.'),
        ),
        mobytFrom: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The sender for the Mobyt service.'),
        ),
        mobytTypeQuality: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description(
            "The quality of your message: 'N' for high, 'L' for medium, 'LL' for low, for the Mobyt service.",
          ),
        ),
        mobytUserKey: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The user key for the Mobyt service.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportMobytGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportMobytId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportOctopush: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportOctopushGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportOctopush: t.procedure
    .input(TransportOctopushPostSchema)
    .output(TransportOctopushGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportOctopushId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportOctopushGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportOctopushId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        octopushApiKey: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The API key for the Octopush service. Stored in encrypted format.'),
        ),
        octopushFrom: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The sender value for the Octopush service.'),
        ),
        octopushType: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description(
            "The SMS type ('XXX' = SMS LowCost; 'FR' = SMS Premium; 'WWW' = SMS World) for the Octopush service.",
          ),
        ),
        octopushUserLogin: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The user login (email) for the Octopush service.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportOctopushGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportOctopushId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportOneSignal: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportOneSignalGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportOneSignal: t.procedure
    .input(TransportOneSignalPostSchema)
    .output(TransportOneSignalGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportOneSignalId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportOneSignalGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportOneSignalId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        oneSignalApiKey: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description(
            'The API (auth) key for the One Signal service. Stored in encrypted format.',
          ),
        ),
        oneSignalAppId: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The App ID for the One Signal service.'),
        ),
        oneSignalDefaultRecipientId: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The optional default recipient ID for the One Signal service.'),
          ),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportOneSignalGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportOneSignalId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportOpsgenie: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportOpsgenieGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportOpsgenie: t.procedure
    .input(TransportOpsgeniePostSchema)
    .output(TransportOpsgenieGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportOpsgenieId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportOpsgenieGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportOpsgenieId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        opsgenieAlias: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The alias for the Opsgenie service.'),
          ),
        ),
        opsgenieApiKey: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The API key for the Opsgenie service. Stored in encrypted format.'),
        ),
        opsgenieEntity: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The entity for the Opsgenie service.'),
          ),
        ),
        opsgenieNote: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The note for the Opsgenie service.'),
          ),
        ),
        opsgeniePriority: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The priority for the Opsgenie service.'),
          ),
        ),
        opsgenieUser: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The user for the Opsgenie service.'),
          ),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportOpsgenieGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportOpsgenieId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportOrangeSms: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportOrangeSmsGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportOrangeSms: t.procedure
    .input(TransportOrangeSmsPostSchema)
    .output(TransportOrangeSmsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportOrangeSmsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportOrangeSmsGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportOrangeSmsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        orangeSmsClientId: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The app client ID for the Orange SMS service.'),
        ),
        orangeSmsClientSecret: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description(
            'The app client secret for the Orange SMS service. Stored in encrypted format.',
          ),
        ),
        orangeSmsFrom: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The sender phone number for the Orange SMS service.'),
        ),
        orangeSmsSenderName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The sender name for the Orange SMS service.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportOrangeSmsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportOrangeSmsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportOvhCloud: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportOvhCloudGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportOvhCloud: t.procedure
    .input(TransportOvhCloudPostSchema)
    .output(TransportOvhCloudGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportOvhCloudId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportOvhCloudGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportOvhCloudId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        ovhCloudApplicationKey: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The application key for the OVHcloud service.'),
        ),
        ovhCloudApplicationSecret: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description(
            'The application secret for the OVHcloud service. Stored in encrypted format.',
          ),
        ),
        ovhCloudConsumerKey: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The consumer key for the OVHcloud service.'),
        ),
        ovhCloudSender: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The optional sender for the OVHcloud service.'),
          ),
        ),
        ovhCloudServiceName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The service name for the OVHcloud service.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportOvhCloudGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportOvhCloudId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportPagerDuty: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportPagerDutyGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportPagerDuty: t.procedure
    .input(TransportPagerDutyPostSchema)
    .output(TransportPagerDutyGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportPagerDutyId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportPagerDutyGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportPagerDutyId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        pagerDutyApiToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The API token for the Pager Duty service. Stored in encrypted format.'),
        ),
        pagerDutyDedupKey: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The dedup key for the Pager Duty service.'),
          ),
        ),
        pagerDutyEventAction: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The event action for the Pager Duty service.'),
        ),
        pagerDutyPayloadClass: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The payload class for the Pager Duty service.'),
          ),
        ),
        pagerDutyPayloadComponent: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The payload component for the Pager Duty service.'),
          ),
        ),
        pagerDutyPayloadGroup: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The payload group for the Pager Duty service.'),
          ),
        ),
        pagerDutyPayloadSeverity: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The payload severity for the Pager Duty service.'),
          ),
        ),
        pagerDutyPayloadSource: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The payload source for the Pager Duty service.'),
          ),
        ),
        pagerDutyRoutingKey: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The routing key for the Pager Duty service.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportPagerDutyGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportPagerDutyId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportPagerTree: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportPagerTreeGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportPagerTree: t.procedure
    .input(TransportPagerTreePostSchema)
    .output(TransportPagerTreeGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportPagerTreeId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportPagerTreeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportPagerTreeId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        pagerTreeAccessToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The access token for the Pager Tree service. Stored in encrypted format.'),
        ),
        pagerTreeAccountUserId: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description(
              'The account user ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
            ),
          ),
        ),
        pagerTreeRouterId: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description(
              'The router ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
            ),
          ),
        ),
        pagerTreeTeamId: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description(
              'The team ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
            ),
          ),
        ),
        pagerTreeUrgency: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The urgency for the Pager Tree service.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportPagerTreeGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportPagerTreeId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportPlivo: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportPlivoGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportPlivo: t.procedure
    .input(TransportPlivoPostSchema)
    .output(TransportPlivoGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportPlivoId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportPlivoGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportPlivoId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        plivoAuthId: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The auth ID for the Plivo service.'),
        ),
        plivoAuthToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The auth token for the Plivo service. Stored in encrypted format.'),
        ),
        plivoFrom: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The sender value for the Plivo service.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportPlivoGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportPlivoId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportPushbullet: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportPushbulletGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportPushbullet: t.procedure
    .input(TransportPushbulletPostSchema)
    .output(TransportPushbulletGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportPushbulletId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportPushbulletGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportPushbulletId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        pushbulletAccessToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The access token for the Pushbullet service. Stored in encrypted format.'),
        ),
        pushbulletEmail: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.email(), v.maxCodePoints(255))),
            v.description('The recipient email for the Pushbullet service.'),
            v.metadata({ externalDocs: { url: 'https://schema.org/email' } }),
          ),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportPushbulletGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportPushbulletId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportPushover: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportPushoverGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportPushover: t.procedure
    .input(TransportPushoverPostSchema)
    .output(TransportPushoverGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportPushoverId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportPushoverGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportPushoverId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        pushoverAppToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The app token for the Pushover service. Stored in encrypted format.'),
        ),
        pushoverUserKey: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The user key for the Pushover service.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportPushoverGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportPushoverId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportPushy: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportPushyGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportPushy: t.procedure
    .input(TransportPushyPostSchema)
    .output(TransportPushyGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportPushyId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportPushyGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportPushyId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        pushyApiKey: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The API key for the Pushy service. Stored in encrypted format.'),
        ),
        pushyTo: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The recipient ID for the Pushy service.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportPushyGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportPushyId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportRingCentral: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportRingCentralGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportRingCentral: t.procedure
    .input(TransportRingCentralPostSchema)
    .output(TransportRingCentralGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportRingCentralId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportRingCentralGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportRingCentralId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        ringCentralApiToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The API token for the Ring Central service. Stored in encrypted format.'),
        ),
        ringCentralFrom: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The sender value for the Ring Central service.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportRingCentralGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportRingCentralId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportRocketChat: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportRocketChatGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportRocketChat: t.procedure
    .input(TransportRocketChatPostSchema)
    .output(TransportRocketChatGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportRocketChatId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportRocketChatGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportRocketChatId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        rocketChatChannel: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The channel for the Rocket Chat service.'),
        ),
        rocketChatToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description(
            'The access token for the Rocket Chat service. Stored in encrypted format.',
          ),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportRocketChatGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportRocketChatId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSendberry: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportSendberryGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSendberry: t.procedure
    .input(TransportSendberryPostSchema)
    .output(TransportSendberryGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSendberryId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportSendberryGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSendberryId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        sendberryAuthKey: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The auth key for the Sendberry service.'),
        ),
        sendberryFrom: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The sender name or phone number for the Sendberry service.'),
        ),
        sendberryPassword: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The password for the Sendberry service. Stored in encrypted format.'),
        ),
        sendberryUsername: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The username for the Sendberry service.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportSendberryGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSendberryId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSendinblue: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportSendinblueGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSendinblue: t.procedure
    .input(TransportSendinbluePostSchema)
    .output(TransportSendinblueGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSendinblueId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportSendinblueGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSendinblueId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        sendinblueApiKey: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The API key for the Sendinblue service. Stored in encrypted format.'),
        ),
        sendinblueSenderPhone: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The sender phone number for the Sendinblue service.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportSendinblueGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSendinblueId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSimpleTextin: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportSimpleTextinGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSimpleTextin: t.procedure
    .input(TransportSimpleTextinPostSchema)
    .output(TransportSimpleTextinGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSimpleTextinId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportSimpleTextinGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSimpleTextinId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        simpleTextinApiKey: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The API key for the SimpleTextin service. Stored in encrypted format.'),
        ),
        simpleTextinFrom: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The from value for the SimpleTextin service.'),
          ),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportSimpleTextinGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSimpleTextinId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSinch: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportSinchGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSinch: t.procedure
    .input(TransportSinchPostSchema)
    .output(TransportSinchGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSinchId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportSinchGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSinchId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        sinchAuthToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The auth token for the Sinch service. Stored in encrypted format.'),
        ),
        sinchFrom: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The sender for the Sinch service.'),
        ),
        sinchServicePlanId: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The service plan ID for the Sinch service.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportSinchGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSinchId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSlack: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportSlackGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSlack: t.procedure
    .input(TransportSlackPostSchema)
    .output(TransportSlackGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSlackId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportSlackGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSlackId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        slackChannel: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description(
            'The channel (channel, private group, or IM channel to send message to, it can be an encoded ID, or a name) for the Slack service.',
          ),
        ),
        slackToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The token for the Slack service. Stored in encrypted format.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportSlackGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSlackId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSmsBiuras: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportSmsBiurasGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSmsBiuras: t.procedure
    .input(TransportSmsBiurasPostSchema)
    .output(TransportSmsBiurasGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSmsBiurasId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportSmsBiurasGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSmsBiurasId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        smsBiurasApiKey: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The API key for the SMSBIURAS service. Stored in encrypted format.'),
        ),
        smsBiurasFrom: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The sender for the SMSBIURAS service.'),
        ),
        smsBiurasUid: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The client code for the SMSBIURAS service.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportSmsBiurasGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSmsBiurasId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSmsFactor: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportSmsFactorGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSmsFactor: t.procedure
    .input(TransportSmsFactorPostSchema)
    .output(TransportSmsFactorGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSmsFactorId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportSmsFactorGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSmsFactorId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        smsFactorPushType: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The push type for the SMSFactor service.'),
        ),
        smsFactorSender: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The sender value for the SMSFactor service.'),
        ),
        smsFactorToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The token for the SMSFactor service. Stored in encrypted format.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportSmsFactorGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSmsFactorId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSms77: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportSms77GetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSms77: t.procedure
    .input(TransportSms77PostSchema)
    .output(TransportSms77GetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSms77Id: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportSms77GetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSms77Id: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        sms77ApiKey: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The API key for the Sms77 service. Stored in encrypted format.'),
        ),
        sms77From: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The optional sender for the Sms77 service.'),
          ),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportSms77GetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSms77Id: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSmsapi: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportSmsapiGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSmsapi: t.procedure
    .input(TransportSmsapiPostSchema)
    .output(TransportSmsapiGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSmsapiId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportSmsapiGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSmsapiId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        smsapiFrom: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The sender name for the SMS API service.'),
        ),
        smsapiToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The API token for the SMS API service. Stored in encrypted format.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportSmsapiGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSmsapiId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSmsc: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportSmscGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSmsc: t.procedure
    .input(TransportSmscPostSchema)
    .output(TransportSmscGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSmscId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportSmscGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSmscId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        smscFrom: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The sender (NB: text identity, not a phone number) for the Smsc service.'),
        ),
        smscLogin: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The login for the Smsc service.'),
        ),
        smscPassword: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The API password for the Smsc service. Stored in encrypted format.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportSmscGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSmscId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSmsmode: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportSmsmodeGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSmsmode: t.procedure
    .input(TransportSmsmodePostSchema)
    .output(TransportSmsmodeGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSmsmodeId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportSmsmodeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSmsmodeId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        smsmodeApiKey: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The API key for the Smsmode service. Stored in encrypted format.'),
        ),
        smsmodeFrom: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The from value for the Smsmode service.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportSmsmodeGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSmsmodeId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSpotHit: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportSpotHitGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSpotHit: t.procedure
    .input(TransportSpotHitPostSchema)
    .output(TransportSpotHitGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSpotHitId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportSpotHitGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSpotHitId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        spotHitFrom: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description(
            'The sender (3-11 letters, default is a 5 digits phone number) for the Spot-Hit service.',
          ),
        ),
        spotHitToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The API token for the Spot-Hit service. Stored in encrypted format.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportSpotHitGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSpotHitId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportTelegram: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportTelegramGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportTelegram: t.procedure
    .input(TransportTelegramPostSchema)
    .output(TransportTelegramGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportTelegramId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportTelegramGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportTelegramId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        telegramChatId: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The chat ID for the Telegram service.'),
        ),
        telegramToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The token for the Telegram service. Stored in encrypted format.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportTelegramGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportTelegramId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportTelnyx: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportTelnyxGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportTelnyx: t.procedure
    .input(TransportTelnyxPostSchema)
    .output(TransportTelnyxGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportTelnyxId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportTelnyxGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportTelnyxId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        telnyxApiKey: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The API key for the Telnyx service. Stored in encrypted format.'),
        ),
        telnyxFrom: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The from value for the Telnyx service.'),
        ),
        telnyxMessagingProfileId: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description(
            'The messaging profile ID (You need this in order to show a name to the recipient instead of just the phone number) for the Telnyx service.',
          ),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportTelnyxGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportTelnyxId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportTermii: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportTermiiGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportTermii: t.procedure
    .input(TransportTermiiPostSchema)
    .output(TransportTermiiGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportTermiiId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportTermiiGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportTermiiId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        termiiApiKey: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The API key for the Termii service. Stored in encrypted format.'),
        ),
        termiiChannel: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The channel for the Termii service.'),
        ),
        termiiFrom: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The sender value for the Termii service.'),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
      }),
    )
    .output(TransportTermiiGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportTermiiId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportTrello: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportTrelloGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportTrello: t.procedure
    .input(TransportTrelloPostSchema)
    .output(TransportTrelloGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportTrelloId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportTrelloGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportTrelloId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
        trelloApiKey: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The API key for the Trello service.'),
        ),
        trelloApiToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The API token for the Trello service. Stored in encrypted format.'),
        ),
        trelloListId: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The list ID for the Trello service.'),
        ),
      }),
    )
    .output(TransportTrelloGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportTrelloId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportTurboSms: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportTurboSmsGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportTurboSms: t.procedure
    .input(TransportTurboSmsPostSchema)
    .output(TransportTurboSmsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportTurboSmsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportTurboSmsGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportTurboSmsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
        turboSmsAuthToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The auth token for the TurboSms service. Stored in encrypted format.'),
        ),
        turboSmsFrom: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description(
            'The sender name (should be alphanumeric, max 20 characters and activated in your TurboSms account) for the TurboSms service.',
          ),
        ),
      }),
    )
    .output(TransportTurboSmsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportTurboSmsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportTwilio: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportTwilioGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportTwilio: t.procedure
    .input(TransportTwilioPostSchema)
    .output(TransportTwilioGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportTwilioId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportTwilioGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportTwilioId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
        twilioFrom: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The sender for the Twilio service.'),
        ),
        twilioSid: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The SID for the Twilio service.'),
        ),
        twilioToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The token for the Twilio service. Stored in encrypted format.'),
        ),
      }),
    )
    .output(TransportTwilioGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportTwilioId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportTwitter: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportTwitterGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportTwitter: t.procedure
    .input(TransportTwitterPostSchema)
    .output(TransportTwitterGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportTwitterId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportTwitterGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportTwitterId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
        twitterAccessToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The access token for the Twitter service. Stored in encrypted format.'),
        ),
      }),
    )
    .output(TransportTwitterGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportTwitterId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportVonage: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportVonageGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportVonage: t.procedure
    .input(TransportVonagePostSchema)
    .output(TransportVonageGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportVonageId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportVonageGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportVonageId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
        vonageFrom: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The sender for the Vonage service.'),
        ),
        vonageKey: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The key for the Vonage service.'),
        ),
        vonageSecret: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The secret for the Vonage service. Stored in encrypted format.'),
        ),
      }),
    )
    .output(TransportVonageGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportVonageId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportWebhook: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportWebhookGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportWebhook: t.procedure
    .input(TransportWebhookPostSchema)
    .output(TransportWebhookGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportWebhookId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportWebhookGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportWebhookId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        httpMethodCode: v.pipe(
          v.string(),
          v.description('The HTTP request method that must be used.'),
        ),
        mustBeEncryptedValue: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
            v.description(
              'An optional and arbitrary secret value that must be stored in encrypted format, such as an access token. In the webhookUrl and/or webhookHeaders fields, use the special ENCRYPTED_VALUE placeholder (must be uppercase), which we will replace with the decrypted secret value when using the transport.',
            ),
          ),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
        webhookHeaders: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'The HTTP request headers, if any, for the Webhook service. To use the encrypted value:  E.g., Authorization: Bearer ENCRYPTED_VALUE.',
            ),
          ),
        ),
        webhookUrl: v.pipe(
          v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(1000))),
          v.description('The URL for the Webhook service.'),
          v.metadata({ externalDocs: { url: 'https://schema.org/url' } }),
        ),
      }),
    )
    .output(TransportWebhookGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportWebhookId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportYunpian: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportYunpianGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportYunpian: t.procedure
    .input(TransportYunpianPostSchema)
    .output(TransportYunpianGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportYunpianId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportYunpianGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportYunpianId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
        yunpianApiKey: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The API key for the Yunpian service. Stored in encrypted format.'),
        ),
      }),
    )
    .output(TransportYunpianGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportYunpianId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportZendesk: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportZendeskGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportZendesk: t.procedure
    .input(TransportZendeskPostSchema)
    .output(TransportZendeskGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportZendeskId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportZendeskGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportZendeskId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
        zendeskEmail: v.pipe(
          v.nullable(v.pipe(v.string(), v.email(), v.maxCodePoints(255))),
          v.description('The login email address for the Zendesk service.'),
          v.metadata({ externalDocs: { url: 'https://schema.org/email' } }),
        ),
        zendeskHost: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
              ),
              v.maxCodePoints(255),
            ),
          ),
          v.description('The host name for the Zendesk service (domain.zendesk.com).'),
        ),
        zendeskToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The token for the Zendesk service. Stored in encrypted format.'),
        ),
      }),
    )
    .output(TransportZendeskGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportZendeskId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportZulip: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(v.array(v.string())),
        partition: v.optional(v.string()),
        'partition[]': v.optional(v.array(v.string())),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TransportZulipGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportZulip: t.procedure
    .input(TransportZulipPostSchema)
    .output(TransportZulipGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportZulipId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransportZulipGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportZulipId: t.procedure
    .input(
      v.object({
        id: v.string(),
        dataSegmentCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
        ),
        transportName: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the transport.'),
        ),
        zulipChannel: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The channel for the Zulip service.'),
        ),
        zulipEmail: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The email for the Zulip service.'),
        ),
        zulipHost: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The host for the Zulip service.'),
        ),
        zulipToken: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('The token for the Zulip service. Stored in encrypted format.'),
        ),
      }),
    )
    .output(TransportZulipGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportZulipId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUserAccount: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(UserAccountGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserAccountLevelCode: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        'properties[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(UserAccountLevelCodeGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserAccountLevelCodeId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(UserAccountLevelCodeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserAccountId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(UserAccountGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserAccountId: t.procedure
    .input(
      v.object({
        id: v.string(),
        creditsOveragePercentTripSwitch: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
            v.description(
              "If the credits consumed in the billing period are this percentage above the account plan's included credits, cease further consumption of credits until the end of the billing period. Any integer between 1 and 1,000. Optional. Leave blank for no limit.",
            ),
          ),
        ),
      }),
    )
    .output(UserAccountGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
