import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        monitor: z.string().exactOptional(),
        'monitor[]': z.array(z.string()).exactOptional(),
        alertService: z.string().exactOptional(),
        'alertService[]': z.array(z.string()).exactOptional(),
        alertLogStatusCode: z.string().exactOptional(),
        'alertLogStatusCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(AlertLogGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlertLogStatusCode: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(AlertLogStatusCodeGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlertLogStatusCodeId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AlertLogStatusCodeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlertLogId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AlertLogGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlertService: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(AlertServiceGetSchema))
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
      z.object({
        page: z.int().default(1).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(AlertServiceTransportCodeGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlertServiceTransportCodeId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AlertServiceTransportCodeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlertServiceId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AlertServiceGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAlertServiceId: t.procedure
    .input(
      z.object({
        id: z.string(),
        alertServiceName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the alert service. Max 255 characters.' }),
        alertServiceNotes: z
          .string()
          .max(10000)
          .nullable()
          .meta({
            description:
              'Notes about the alert service. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
          })
          .exactOptional(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        mediaObjects: z
          .array(z.string())
          .meta({
            description:
              'Media objects that must be sent with each alert. Only applicable when you use your own email alert services.',
          })
          .exactOptional(),
        recipientEmailAddress: z
          .email()
          .max(255)
          .nullable()
          .meta({
            description: 'The email address where alerts will be sent.',
            externalDocs: { url: 'https://schema.org/email' },
          }),
        recipientPhoneNumber: z
          .string()
          .max(255)
          .nullable()
          .meta({
            description:
              'The phone number where alerts will be sent. Ensure that the number format complies with the external transport service that will send the alert.',
          }),
        transportAlerta: z.string().nullable().exactOptional(),
        transportAllMySms: z.string().nullable().exactOptional(),
        transportAmazonSns: z.string().nullable().exactOptional(),
        transportBandwidth: z.string().nullable().exactOptional(),
        transportChatwork: z.string().nullable().exactOptional(),
        transportClickSend: z.string().nullable().exactOptional(),
        transportClickatell: z.string().nullable().exactOptional(),
        transportContactEveryone: z.string().nullable().exactOptional(),
        transportDiscord: z.string().nullable().exactOptional(),
        transportEmail: z.string().nullable().exactOptional(),
        transportEngagespot: z.string().nullable().exactOptional(),
        transportEsendex: z.string().nullable().exactOptional(),
        transportExpo: z.string().nullable().exactOptional(),
        transportFirebase: z.string().nullable().exactOptional(),
        transportFortySixElks: z.string().nullable().exactOptional(),
        transportFreeMobile: z.string().nullable().exactOptional(),
        transportFreshdesk: z.string().nullable().exactOptional(),
        transportGatewayApi: z.string().nullable().exactOptional(),
        transportGitter: z.string().nullable().exactOptional(),
        transportGoogleChat: z.string().nullable().exactOptional(),
        transportGotify: z.string().nullable().exactOptional(),
        transportHelpScout: z.string().nullable().exactOptional(),
        transportInfobip: z.string().nullable().exactOptional(),
        transportIqsms: z.string().nullable().exactOptional(),
        transportKazInfoTeh: z.string().nullable().exactOptional(),
        transportLightSms: z.string().nullable().exactOptional(),
        transportLineNotify: z.string().nullable().exactOptional(),
        transportLinkedIn: z.string().nullable().exactOptional(),
        transportMailjet: z.string().nullable().exactOptional(),
        transportMastodon: z.string().nullable().exactOptional(),
        transportMattermost: z.string().nullable().exactOptional(),
        transportMercure: z.string().nullable().exactOptional(),
        transportMessageBird: z.string().nullable().exactOptional(),
        transportMessageMedia: z.string().nullable().exactOptional(),
        transportMicrosoftTeams: z.string().nullable().exactOptional(),
        transportMobyt: z.string().nullable().exactOptional(),
        transportOctopush: z.string().nullable().exactOptional(),
        transportOneSignal: z.string().nullable().exactOptional(),
        transportOpsgenie: z.string().nullable().exactOptional(),
        transportOrangeSms: z.string().nullable().exactOptional(),
        transportOvhCloud: z.string().nullable().exactOptional(),
        transportPagerDuty: z.string().nullable().exactOptional(),
        transportPagerTree: z.string().nullable().exactOptional(),
        transportPlivo: z.string().nullable().exactOptional(),
        transportPushbullet: z.string().nullable().exactOptional(),
        transportPushover: z.string().nullable().exactOptional(),
        transportPushy: z.string().nullable().exactOptional(),
        transportRingCentral: z.string().nullable().exactOptional(),
        transportRocketChat: z.string().nullable().exactOptional(),
        transportSendberry: z.string().nullable().exactOptional(),
        transportSendinblue: z.string().nullable().exactOptional(),
        transportSimpleTextin: z.string().nullable().exactOptional(),
        transportSinch: z.string().nullable().exactOptional(),
        transportSlack: z.string().nullable().exactOptional(),
        transportSms77: z.string().nullable().exactOptional(),
        transportSmsBiuras: z.string().nullable().exactOptional(),
        transportSmsFactor: z.string().nullable().exactOptional(),
        transportSmsapi: z.string().nullable().exactOptional(),
        transportSmsc: z.string().nullable().exactOptional(),
        transportSmsmode: z.string().nullable().exactOptional(),
        transportSpotHit: z.string().nullable().exactOptional(),
        transportTelegram: z.string().nullable().exactOptional(),
        transportTelnyx: z.string().nullable().exactOptional(),
        transportTermii: z.string().nullable().exactOptional(),
        transportTrello: z.string().nullable().exactOptional(),
        transportTurboSms: z.string().nullable().exactOptional(),
        transportTwilio: z.string().nullable().exactOptional(),
        transportTwitter: z.string().nullable().exactOptional(),
        transportVonage: z.string().nullable().exactOptional(),
        transportWebhook: z.string().nullable().exactOptional(),
        transportYunpian: z.string().nullable().exactOptional(),
        transportZendesk: z.string().nullable().exactOptional(),
        transportZulip: z.string().nullable().exactOptional(),
      }),
    )
    .output(AlertServiceGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAlertServiceId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiCreditsConsumption: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(CreditsConsumptionGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCreditsConsumptionId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(CreditsConsumptionGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHttpMethodCode: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(HttpMethodCodeGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHttpMethodCodeId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(HttpMethodCodeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMediaObject: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(MediaObjectGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMediaObject: t.procedure.output(MediaObjectGetSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiMediaObjectId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(MediaObjectGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMediaObjectId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiMonitor: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(MonitorGetSchema))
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
      z.object({
        page: z.int().default(1).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(MonitorStatusCodeGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonitorStatusCodeId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(MonitorStatusCodeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonitorStatusLog: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        monitor: z.string().exactOptional(),
        'monitor[]': z.array(z.string()).exactOptional(),
        monitorStatusCode: z.string().exactOptional(),
        'monitorStatusCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(MonitorStatusLogGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonitorStatusLogId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(MonitorStatusLogGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonitorTypeCode: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(MonitorTypeCodeGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonitorTypeCodeId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(MonitorTypeCodeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonitorId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(MonitorGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiMonitorId: t.procedure
    .input(
      z.object({
        id: z.string(),
        alertPayloadExtended: z
          .string()
          .max(2100000)
          .nullable()
          .meta({
            description:
              'Payload that must be sent in the body of each alert when you use your own email or webhook alert services. This is the body for email alerts and the request body for webhook alerts. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 2 MB characters.',
          })
          .exactOptional(),
        alertPayloadShort: z
          .string()
          .max(100)
          .nullable()
          .meta({
            description:
              'Payload that must be sent in the body of each alert when you use your own short message alert services. This also serves as the subject for email alerts. Not used for webhooks. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 100 characters.',
          })
          .exactOptional(),
        alertServices: z
          .array(z.string())
          .meta({ description: 'The alert services that are related to this resource.' })
          .exactOptional(),
        allowUnauthenticatedPings: z
          .boolean()
          .meta({
            description:
              'Indicates that the monitor will accept pings that are not OAuth authenticated.',
          })
          .exactOptional(),
        contentCheckMustNotExist: z
          .boolean()
          .meta({
            description:
              'Indicates that the Web Content monitor must verify the absence of the text or the Xpath node, and dispatch an alert if it is present. The default behavior is to verify the presence of the text or the Xpath node, and dispatch an alert if it is absent.',
          })
          .exactOptional(),
        contentCheckText: z
          .string()
          .nullable()
          .meta({
            description:
              'The text (case-insensitive) that must or must not be present at the contentCheckUrl. If contentCheckXpathFilter is supplied, then the only the text within that nodes is evaluated, otherwise text on the entire web page is evaluated.',
          })
          .exactOptional(),
        contentCheckUrl: z
          .url()
          .nullable()
          .meta({
            description:
              'The URL that the Web Content monitor type must evaluate for the specified conditions.',
            externalDocs: { url: 'https://schema.org/url' },
          })
          .exactOptional(),
        contentCheckXpathFilter: z
          .string()
          .nullable()
          .meta({
            description:
              'The Xpath filter (<a href="https://en.wikipedia.org/wiki/XPath">Xpath</a>, <a href="https://devhints.io/xpath">Xpath Cheatsheet</a>) that selects a specific node in the HTML of the target web page. If contentCheckText is supplied, then only the text within the selected node is evaluated. If contentCheckText is left empty, then the presence or the absence of the selected node is evaluated.',
          })
          .exactOptional(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        graceSeconds: z
          .int()
          .nullable()
          .meta({
            description:
              'The number of grace seconds after expiry of the time when the next ping was expected, before raising an alert. The number of grace seconds to allow before classifying a Measured Monitor task duration as an anomaly.',
          })
          .exactOptional(),
        intervalDays: z
          .int()
          .min(0)
          .nullable()
          .meta({
            description:
              'The number of days in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
          })
          .exactOptional(),
        intervalHours: z
          .int()
          .min(0)
          .nullable()
          .meta({
            description:
              'The number of hours in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
          })
          .exactOptional(),
        intervalMinutes: z
          .int()
          .min(0)
          .nullable()
          .meta({
            description:
              'The number of minutes in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
          })
          .exactOptional(),
        intervalMonths: z
          .int()
          .min(0)
          .nullable()
          .meta({
            description:
              'The number of months in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
          })
          .exactOptional(),
        intervalSeconds: z
          .int()
          .min(0)
          .nullable()
          .meta({
            description:
              'The number of seconds in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
          })
          .exactOptional(),
        intervalYears: z
          .int()
          .min(0)
          .nullable()
          .meta({
            description:
              'The number of years in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
          })
          .exactOptional(),
        isMonitorPaused: z
          .boolean()
          .meta({ description: 'Indicates that the monitor is paused and will not send alerts.' })
          .exactOptional(),
        monitorName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the monitor. Max 255 characters.' }),
        monitorNotes: z
          .string()
          .max(10000)
          .nullable()
          .meta({
            description:
              'Notes about the monitor. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
          })
          .exactOptional(),
        publicDescription: z
          .string()
          .max(10000)
          .nullable()
          .meta({
            description:
              'A text description of the monitor that is accessible to unauthenticated users that receive an alert from the monitor. Formatting using Markdown is allowed. HTML will be removed.',
          })
          .exactOptional(),
        startMonitorAt: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'When to start the Regular Interval type monitor or Heartbeat type monitor, or when to send the first alert of the Scheduled Repeatable Alert monitor. Cannot be blank for a Regular Interval, Heartbeat, or Scheduled Repeatable Alert type monitor, must be blank for other monitors types. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored.',
          })
          .exactOptional(),
        timezoneCode: z
          .string()
          .meta({
            description:
              'The timezone of the monitor. Dates and times in alerts and reports will be in this time zone.',
          }),
        webResponseSecondsLimit: z
          .int()
          .min(0)
          .nullable()
          .meta({
            description:
              'The time in seconds that the Web Response monitor type must allow for the web page to respond.',
          })
          .exactOptional(),
        webResponseUrl: z
          .url()
          .nullable()
          .meta({
            description:
              'The URL that the Web Response monitor type must evaluate for the specified conditions.',
            externalDocs: { url: 'https://schema.org/url' },
          })
          .exactOptional(),
      }),
    )
    .output(MonitorGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMonitorId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPartition: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(PartitionGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(PartitionGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPartitionId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        partitionName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the partition. Max 255 characters.' }),
        partitionNotes: z
          .string()
          .max(10000)
          .nullable()
          .meta({
            description:
              'Notes about the partition. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
          })
          .exactOptional(),
      }),
    )
    .output(PartitionGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPartitionId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPing: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        monitor: z.string().exactOptional(),
        'monitor[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(PingGetSchema))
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
      z.object({
        page: z.int().default(1).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(PingMethodCodeGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPingMethodCodeId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(PingMethodCodeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPingId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(PingGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamInvitation: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        inviteeEmail: z.string().exactOptional(),
        'inviteeEmail[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TeamInvitationGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TeamInvitationGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTeamInvitationId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTeamMember: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        userAccount: z.string().exactOptional(),
        'userAccount[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TeamMemberGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamMemberRoleCode: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TeamMemberRoleCodeGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamMemberRoleCodeId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(TeamMemberRoleCodeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamMemberId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(TeamMemberGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTeamMemberId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        teamMemberRoleCode: z
          .string()
          .nullable()
          .meta({ description: 'The role of the team member on the team.' }),
      }),
    )
    .output(TeamMemberGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTeamMemberId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTimezoneCode: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TimezoneCodeGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTimezoneCodeId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(TimezoneCodeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportAlerta: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportAlertaGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportAlertaGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportAlertaId: t.procedure
    .input(
      z.object({
        id: z.string(),
        alertaApiKey: z
          .string()
          .max(1000)
          .nullable()
          .meta({ description: 'The API key for the Alerta service.' }),
        alertaCorrelate: z
          .string()
          .max(255)
          .nullable()
          .meta({
            description: 'The comma-separated list of related event names for the Alerta service.',
          })
          .exactOptional(),
        alertaEnvironment: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The environment value for the Alerta service.' })
          .exactOptional(),
        alertaEvent: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The event value for the Alerta service.' }),
        alertaGroup: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The group value for the Alerta service.' })
          .exactOptional(),
        alertaHost: z
          .hostname()
          .nullable()
          .meta({
            description: 'The host name for the Alerta service (omit the "https://" part).',
          }),
        alertaOrigin: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The origin value for the Alerta service.' })
          .exactOptional(),
        alertaResource: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The resource value for the Alerta service.' }),
        alertaService: z
          .string()
          .max(255)
          .nullable()
          .meta({
            description: 'The comma-separated list of affected services for the Alerta service.',
          })
          .exactOptional(),
        alertaSeverity: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The severity value for the Alerta service.' })
          .exactOptional(),
        alertaStatus: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The status value for the Alerta service.' })
          .exactOptional(),
        alertaTags: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The comma-separated list of tags for the Alerta service.' })
          .exactOptional(),
        alertaType: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The type value for the Alerta service.' })
          .exactOptional(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportAlertaGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportAlertaId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportAllMySms: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportAllMySmsGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportAllMySmsGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportAllMySmsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        allMySmsApiKey: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The API key for the Allmysms service. Stored in encrypted format.',
          }),
        allMySmsFrom: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The sender value (default 36180) for the Allmysms service.' })
          .exactOptional(),
        allMySmsLogin: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The login credential for the Allmysms service.' }),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportAllMySmsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportAllMySmsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportAmazonSns: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportAmazonSnsGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportAmazonSnsGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportAmazonSnsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        amazonSnsAccessKey: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The access key for the Amazon SNS service.' }),
        amazonSnsRegion: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The region for the Amazon SNS service.' }),
        amazonSnsSecretKey: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The secret key for the Amazon SNS service. Stored in encrypted format.',
          }),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportAmazonSnsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportAmazonSnsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportBandwidth: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportBandwidthGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportBandwidthGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportBandwidthId: t.procedure
    .input(
      z.object({
        id: z.string(),
        bandwidthAccountId: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The account ID value for the Bandwidth service.' }),
        bandwidthApplicationId: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The application ID value for the Bandwidth service.' }),
        bandwidthFrom: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The from value for the Bandwidth service.' }),
        bandwidthPassword: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The password for the Bandwidth service. Stored in encrypted format.',
          }),
        bandwidthUsername: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The username for the Bandwidth service.' }),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportBandwidthGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportBandwidthId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportChatwork: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportChatworkGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportChatworkGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportChatworkId: t.procedure
    .input(
      z.object({
        id: z.string(),
        chatworkApiToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The API token for the Chatwork service. Stored in encrypted format.',
          }),
        chatworkRoomId: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The room ID for the Chatwork service.' }),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportChatworkGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportChatworkId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportClickSend: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportClickSendGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportClickSendGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportClickSendId: t.procedure
    .input(
      z.object({
        id: z.string(),
        clickSendApiKey: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The API key for the ClickSend service. Stored in encrypted format.',
          }),
        clickSendApiUsername: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The API username for the ClickSend service.' }),
        clickSendFrom: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The from value for the ClickSend service.' })
          .exactOptional(),
        clickSendFromEmail: z
          .email()
          .max(255)
          .nullable()
          .meta({
            description:
              'The from email value where replies must be emailed for the ClickSend service.',
            externalDocs: { url: 'https://schema.org/email' },
          })
          .exactOptional(),
        clickSendListId: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The recipient list ID value for the ClickSend service.' })
          .exactOptional(),
        clickSendSource: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The source method of sending value for the ClickSend service.' })
          .exactOptional(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportClickSendGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportClickSendId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportClickatell: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportClickatellGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportClickatellGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportClickatellId: t.procedure
    .input(
      z.object({
        id: z.string(),
        clickatellAccessToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The access token for the Clickatell service. Stored in encrypted format.',
          }),
        clickatellFrom: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The from value for the Clickatell service.' }),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportClickatellGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportClickatellId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportContactEveryone: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportContactEveryoneGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportContactEveryoneGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportContactEveryoneId: t.procedure
    .input(
      z.object({
        id: z.string(),
        contactEveryoneCategory: z
          .string()
          .max(255)
          .nullable()
          .meta({
            description:
              'The label of the category that will be displayed in the external service event logs of the ContactEveryone service.',
          })
          .exactOptional(),
        contactEveryoneDiffusionName: z
          .string()
          .max(255)
          .nullable()
          .meta({
            description:
              'The label of the diffusion that will be displayed in the external service event logs of the ContactEveryone service.',
          })
          .exactOptional(),
        contactEveryoneToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The token for the Contact Everyone service. Stored in encrypted format.',
          }),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportContactEveryoneGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportContactEveryoneId: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportDiscord: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportDiscordGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportDiscordGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportDiscordId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        discordToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({ description: 'The token for the Discord service. Stored in encrypted format.' }),
        discordWebhookId: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The webhook ID for the Discord service.' }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportDiscordGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportDiscordId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportEmail: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportEmailGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportEmailGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportEmailId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        emailFromAddress: z
          .email()
          .max(255)
          .nullable()
          .meta({
            description: 'The sender email address for the SMTP Email service.',
            externalDocs: { url: 'https://schema.org/email' },
          }),
        emailFromName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The sender name for the SMTP Email service.' }),
        emailPassword: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The password for the SMTP Email service. Stored in encrypted format.',
          }),
        emailPort: z
          .int()
          .positive()
          .nullable()
          .meta({ description: 'The port for the SMTP Email service.' }),
        emailServer: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The server for the SMTP Email service.' }),
        emailUsername: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The username for the SMTP Email service.' }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportEmailGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportEmailId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportEngagespot: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportEngagespotGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportEngagespotGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportEngagespotId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        engagespotApiKey: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The API key for the EngageSpot service. Stored in encrypted format.',
          }),
        engagespotCampaignName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The campaign name for the EngageSpot service.' }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportEngagespotGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportEngagespotId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportEsendex: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportEsendexGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportEsendexGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportEsendexId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        esendexAccountReference: z
          .string()
          .max(255)
          .nullable()
          .meta({
            description:
              'The account reference that the message should be sent from for the Esendex service.',
          }),
        esendexFrom: z
          .string()
          .max(255)
          .nullable()
          .meta({
            description:
              'The alphanumeric originator for the message to appear to originate from for the Esendex service.',
          }),
        esendexPassword: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The API password for the Esendex service. Stored in encrypted format.',
          }),
        esendexUsername: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The account email for the Esendex service.' }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportEsendexGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportEsendexId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportExpo: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportExpoGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportExpoGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportExpoId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        expoToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({ description: 'The token for the Expo service. Stored in encrypted format.' }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportExpoGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportExpoId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportFirebase: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportFirebaseGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportFirebaseGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportFirebaseId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        firebasePassword: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The password for the Firebase service. Stored in encrypted format.',
          }),
        firebaseUsername: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The username for the Firebase service.' }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportFirebaseGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportFirebaseId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportFortySixElks: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportFortySixElksGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportFortySixElksGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportFortySixElksId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        fortySixElksApiPassword: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The API password for the 46elks service. Stored in encrypted format.',
          }),
        fortySixElksApiUsername: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The API username for the 46elks service.' }),
        fortySixElksFrom: z
          .string()
          .max(255)
          .nullable()
          .meta({
            description:
              'The alphanumeric originator for the message to appear to originate from for the 46elks service.',
          }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportFortySixElksGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportFortySixElksId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportFreeMobile: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportFreeMobileGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportFreeMobileGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportFreeMobileId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        freeMobileApiKey: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The API key for the Free Mobile service. Stored in encrypted format.',
          }),
        freeMobileLogin: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The login for the Free Mobile service.' }),
        freeMobilePhone: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The phone number for the Free Mobile service.' }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportFreeMobileGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportFreeMobileId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportFreshdesk: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportFreshdeskGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportFreshdeskGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportFreshdeskId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        freshdeskApiKey: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The API key for the Freshdesk service. Stored in encrypted format.',
          }),
        freshdeskEmail: z
          .email()
          .max(255)
          .nullable()
          .meta({
            description: 'The requester email address for the Freshdesk service.',
            externalDocs: { url: 'https://schema.org/email' },
          }),
        freshdeskHost: z
          .hostname()
          .max(255)
          .nullable()
          .meta({ description: 'The host name for the Freshdesk service (domain.freshdesk.com).' }),
        freshdeskPriority: z
          .string()
          .nullable()
          .meta({ description: 'The ticket priority for the Freshdesk service.' })
          .exactOptional(),
        freshdeskType: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The ticket type for the Freshdesk service.' })
          .exactOptional(),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportFreshdeskGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportFreshdeskId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportGatewayApi: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportGatewayApiGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportGatewayApiGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportGatewayApiId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        gatewayApiFrom: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The sender name for the Gateway API service.' }),
        gatewayApiToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The token for the Gateway API service. Stored in encrypted format.',
          }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportGatewayApiGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportGatewayApiId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportGitter: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportGitterGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportGitterGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportGitterId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        gitterRoomId: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The room ID for the Gitter service.' }),
        gitterToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({ description: 'The token for the Gitter service. Stored in encrypted format.' }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportGitterGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportGitterId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportGoogleChat: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportGoogleChatGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportGoogleChatGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportGoogleChatId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        googleChatAccessKey: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The access key for the Google Chat service.' }),
        googleChatAccessToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description:
              'The access token for the Google Chat service. Stored in encrypted format.',
          }),
        googleChatSpace: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The space name for the Google Chat service.' }),
        googleChatThreadKey: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The optional thread key for the Google Chat service.' })
          .exactOptional(),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportGoogleChatGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportGoogleChatId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportGotify: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportGotifyGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportGotifyGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportGotifyId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        gotifyApiUrl: z
          .url()
          .max(255)
          .nullable()
          .meta({
            description:
              'The API URL name for the Gotify service (https://example.com) - (do not include the path /message/createMessage).',
            externalDocs: { url: 'https://schema.org/url' },
          }),
        gotifyAppToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The app token for the Gotify service. Stored in encrypted format.',
          }),
        gotifyPriority: z
          .string()
          .nullable()
          .meta({ description: 'The priority for the Gotify service.' })
          .exactOptional(),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportGotifyGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportGotifyId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportHelpScout: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportHelpScoutGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportHelpScoutGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportHelpScoutId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        helpScoutCustomerEmail: z
          .email()
          .max(255)
          .nullable()
          .meta({
            description: 'The requester customer email address for the HelpScout service.',
            externalDocs: { url: 'https://schema.org/email' },
          }),
        helpScoutMailboxId: z
          .int()
          .positive()
          .nullable()
          .meta({ description: 'The mailbox ID for the HelpScout service.' })
          .exactOptional(),
        helpScoutOauthToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The OAuth token for the HelpScout service. Stored in encrypted format.',
          }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportHelpScoutGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportHelpScoutId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportInfobip: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportInfobipGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportInfobipGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportInfobipId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        infobipAuthToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The auth token for the Infobip service. Stored in encrypted format.',
          }),
        infobipFrom: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The sender value for the Infobip service.' }),
        infobipHost: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The host for the Infobip service.' }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportInfobipGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportInfobipId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportIqsms: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportIqsmsGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportIqsmsGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportIqsmsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        iqsmsFrom: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The sender value for the Iqsms service.' }),
        iqsmsLogin: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The login for the Iqsms service.' }),
        iqsmsPassword: z
          .string()
          .max(1000)
          .nullable()
          .meta({ description: 'The password for the Iqsms service. Stored in encrypted format.' }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportIqsmsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportIqsmsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportKazInfoTeh: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportKazInfoTehGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportKazInfoTehGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportKazInfoTehId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        kazInfoTehFrom: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The from value for the KazInfoTeh service.' }),
        kazInfoTehPassword: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The password for the KazInfoTeh service. Stored in encrypted format.',
          }),
        kazInfoTehUsername: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The username for the KazInfoTeh service.' }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportKazInfoTehGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportKazInfoTehId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportLightSms: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportLightSmsGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportLightSmsGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportLightSmsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        lightSmsLogin: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The login for the LightSMS service.' }),
        lightSmsPhone: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The sender phone number for the LightSMS service.' }),
        lightSmsToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({ description: 'The token for the LightSMS service. Stored in encrypted format.' }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportLightSmsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportLightSmsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportLineNotify: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportLineNotifyGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportLineNotifyGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportLineNotifyId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        lineNotifyAccessToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description:
              'The access token for the LINE Notify service. Stored in encrypted format.',
          }),
        lineNotifyStickerId: z
          .string()
          .nullable()
          .meta({ description: 'The sticker ID value for the LINE Notify service.' })
          .exactOptional(),
        lineNotifyStickerPackageId: z
          .string()
          .nullable()
          .meta({ description: 'The sticker package ID value for the LINE Notify service.' })
          .exactOptional(),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportLineNotifyGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportLineNotifyId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportLinkedIn: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportLinkedInGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportLinkedInGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportLinkedInId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        linkedInToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The access token for the LinkedIn service. Stored in encrypted format.',
          }),
        linkedInUserId: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The user ID for the LinkedIn service.' }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportLinkedInGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportLinkedInId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportMailjet: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportMailjetGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportMailjetGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportMailjetId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        mailjetFrom: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The alphanumeric sender ID for the MailJet service.' }),
        mailjetToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The SMS auth token for the MailJet service. Stored in encrypted format.',
          }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportMailjetGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportMailjetId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportMastodon: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportMastodonGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportMastodonGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportMastodonId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        mastodonAccessToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The access token for the Mastodon service. Stored in encrypted format.',
          }),
        mastodonHost: z
          .hostname()
          .nullable()
          .meta({
            description: 'The host name for the Mastodon service (omit the "https://" part).',
          }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportMastodonGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportMastodonId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportMattermost: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportMattermostGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportMattermostGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportMattermostId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        mattermostAccessToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The access token for the Mattermost service. Stored in encrypted format.',
          }),
        mattermostChannel: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The default channel ID for the Mattermost service.' }),
        mattermostHost: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The host for the Mattermost service.' }),
        mattermostPath: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The optional path for the Mattermost service.' })
          .exactOptional(),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportMattermostGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportMattermostId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportMercure: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportMercureGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportMercureGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportMercureId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        mercureHubJwtToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description:
              'The JWT token for the hub for the Mercure service. Stored in encrypted format.',
          }),
        mercureHubUrl: z
          .url()
          .max(255)
          .nullable()
          .meta({
            description: 'The URL for the hub for the Mercure service.',
            externalDocs: { url: 'https://schema.org/url' },
          })
          .exactOptional(),
        mercureTopic: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The optional topic for the Mercure service.' })
          .exactOptional(),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportMercureGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportMercureId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportMessageBird: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportMessageBirdGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportMessageBirdGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportMessageBirdId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        messageBirdFrom: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The sender value for the MessageBird service.' }),
        messageBirdToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The token for the MessageBird service. Stored in encrypted format.',
          }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportMessageBirdGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportMessageBirdId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportMessageMedia: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportMessageMediaGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportMessageMediaGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportMessageMediaId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        messageMediaApiKey: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The API key for the MessageMedia service.' }),
        messageMediaApiSecret: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The API secret for the MessageMedia service. Stored in encrypted format.',
          }),
        messageMediaFrom: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The optional registered sender ID for the MessageMedia service.' })
          .exactOptional(),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportMessageMediaGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportMessageMediaId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportMicrosoftTeams: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportMicrosoftTeamsGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportMicrosoftTeamsGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportMicrosoftTeamsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        microsoftTeamsPath: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description:
              "The path (has the following format: 'webhookb2/{uuid}@{uuid}/IncomingWebhook/{id}/{uuid}') for the Microsoft Teams service. Stored in encrypted format.",
          }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportMicrosoftTeamsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportMicrosoftTeamsId: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMobyt: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportMobytGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportMobytGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportMobytId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        mobytAccessToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The access token for the Mobyt service. Stored in encrypted format.',
          }),
        mobytFrom: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The sender for the Mobyt service.' }),
        mobytTypeQuality: z
          .string()
          .max(255)
          .nullable()
          .meta({
            description:
              "The quality of your message: 'N' for high, 'L' for medium, 'LL' for low, for the Mobyt service.",
          }),
        mobytUserKey: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The user key for the Mobyt service.' }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportMobytGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportMobytId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportOctopush: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportOctopushGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportOctopushGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportOctopushId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        octopushApiKey: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The API key for the Octopush service. Stored in encrypted format.',
          }),
        octopushFrom: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The sender value for the Octopush service.' }),
        octopushType: z
          .string()
          .max(255)
          .nullable()
          .meta({
            description:
              "The SMS type ('XXX' = SMS LowCost; 'FR' = SMS Premium; 'WWW' = SMS World) for the Octopush service.",
          }),
        octopushUserLogin: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The user login (email) for the Octopush service.' }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportOctopushGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportOctopushId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportOneSignal: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportOneSignalGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportOneSignalGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportOneSignalId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        oneSignalApiKey: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description:
              'The API (auth) key for the One Signal service. Stored in encrypted format.',
          }),
        oneSignalAppId: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The App ID for the One Signal service.' }),
        oneSignalDefaultRecipientId: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The optional default recipient ID for the One Signal service.' })
          .exactOptional(),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportOneSignalGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportOneSignalId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportOpsgenie: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportOpsgenieGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportOpsgenieGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportOpsgenieId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        opsgenieAlias: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The alias for the Opsgenie service.' })
          .exactOptional(),
        opsgenieApiKey: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The API key for the Opsgenie service. Stored in encrypted format.',
          }),
        opsgenieEntity: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The entity for the Opsgenie service.' })
          .exactOptional(),
        opsgenieNote: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The note for the Opsgenie service.' })
          .exactOptional(),
        opsgeniePriority: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The priority for the Opsgenie service.' })
          .exactOptional(),
        opsgenieUser: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The user for the Opsgenie service.' })
          .exactOptional(),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportOpsgenieGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportOpsgenieId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportOrangeSms: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportOrangeSmsGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportOrangeSmsGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportOrangeSmsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        orangeSmsClientId: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The app client ID for the Orange SMS service.' }),
        orangeSmsClientSecret: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description:
              'The app client secret for the Orange SMS service. Stored in encrypted format.',
          }),
        orangeSmsFrom: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The sender phone number for the Orange SMS service.' }),
        orangeSmsSenderName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The sender name for the Orange SMS service.' }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportOrangeSmsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportOrangeSmsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportOvhCloud: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportOvhCloudGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportOvhCloudGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportOvhCloudId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        ovhCloudApplicationKey: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The application key for the OVHcloud service.' }),
        ovhCloudApplicationSecret: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description:
              'The application secret for the OVHcloud service. Stored in encrypted format.',
          }),
        ovhCloudConsumerKey: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The consumer key for the OVHcloud service.' }),
        ovhCloudSender: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The optional sender for the OVHcloud service.' })
          .exactOptional(),
        ovhCloudServiceName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The service name for the OVHcloud service.' }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportOvhCloudGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportOvhCloudId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportPagerDuty: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportPagerDutyGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportPagerDutyGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportPagerDutyId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        pagerDutyApiToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The API token for the Pager Duty service. Stored in encrypted format.',
          }),
        pagerDutyDedupKey: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The dedup key for the Pager Duty service.' })
          .exactOptional(),
        pagerDutyEventAction: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The event action for the Pager Duty service.' }),
        pagerDutyPayloadClass: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The payload class for the Pager Duty service.' })
          .exactOptional(),
        pagerDutyPayloadComponent: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The payload component for the Pager Duty service.' })
          .exactOptional(),
        pagerDutyPayloadGroup: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The payload group for the Pager Duty service.' })
          .exactOptional(),
        pagerDutyPayloadSeverity: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The payload severity for the Pager Duty service.' })
          .exactOptional(),
        pagerDutyPayloadSource: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The payload source for the Pager Duty service.' })
          .exactOptional(),
        pagerDutyRoutingKey: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The routing key for the Pager Duty service.' }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportPagerDutyGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportPagerDutyId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportPagerTree: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportPagerTreeGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportPagerTreeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportPagerTreeId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        pagerTreeAccessToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The access token for the Pager Tree service. Stored in encrypted format.',
          }),
        pagerTreeAccountUserId: z
          .string()
          .max(255)
          .nullable()
          .meta({
            description:
              'The account user ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
          })
          .exactOptional(),
        pagerTreeRouterId: z
          .string()
          .max(255)
          .nullable()
          .meta({
            description:
              'The router ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
          })
          .exactOptional(),
        pagerTreeTeamId: z
          .string()
          .max(255)
          .nullable()
          .meta({
            description:
              'The team ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
          })
          .exactOptional(),
        pagerTreeUrgency: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The urgency for the Pager Tree service.' }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportPagerTreeGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportPagerTreeId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportPlivo: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportPlivoGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportPlivoGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportPlivoId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        plivoAuthId: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The auth ID for the Plivo service.' }),
        plivoAuthToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The auth token for the Plivo service. Stored in encrypted format.',
          }),
        plivoFrom: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The sender value for the Plivo service.' }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportPlivoGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportPlivoId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportPushbullet: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportPushbulletGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportPushbulletGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportPushbulletId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        pushbulletAccessToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The access token for the Pushbullet service. Stored in encrypted format.',
          }),
        pushbulletEmail: z
          .email()
          .max(255)
          .nullable()
          .meta({
            description: 'The recipient email for the Pushbullet service.',
            externalDocs: { url: 'https://schema.org/email' },
          })
          .exactOptional(),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportPushbulletGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportPushbulletId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportPushover: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportPushoverGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportPushoverGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportPushoverId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        pushoverAppToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The app token for the Pushover service. Stored in encrypted format.',
          }),
        pushoverUserKey: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The user key for the Pushover service.' }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportPushoverGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportPushoverId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportPushy: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportPushyGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportPushyGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportPushyId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        pushyApiKey: z
          .string()
          .max(1000)
          .nullable()
          .meta({ description: 'The API key for the Pushy service. Stored in encrypted format.' }),
        pushyTo: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The recipient ID for the Pushy service.' }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportPushyGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportPushyId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportRingCentral: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportRingCentralGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportRingCentralGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportRingCentralId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        ringCentralApiToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The API token for the Ring Central service. Stored in encrypted format.',
          }),
        ringCentralFrom: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The sender value for the Ring Central service.' }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportRingCentralGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportRingCentralId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportRocketChat: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportRocketChatGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportRocketChatGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportRocketChatId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        rocketChatChannel: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The channel for the Rocket Chat service.' }),
        rocketChatToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description:
              'The access token for the Rocket Chat service. Stored in encrypted format.',
          }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportRocketChatGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportRocketChatId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSendberry: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportSendberryGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportSendberryGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSendberryId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        sendberryAuthKey: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The auth key for the Sendberry service.' }),
        sendberryFrom: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The sender name or phone number for the Sendberry service.' }),
        sendberryPassword: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The password for the Sendberry service. Stored in encrypted format.',
          }),
        sendberryUsername: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The username for the Sendberry service.' }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportSendberryGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSendberryId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSendinblue: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportSendinblueGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportSendinblueGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSendinblueId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        sendinblueApiKey: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The API key for the Sendinblue service. Stored in encrypted format.',
          }),
        sendinblueSenderPhone: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The sender phone number for the Sendinblue service.' }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportSendinblueGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSendinblueId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSimpleTextin: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportSimpleTextinGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportSimpleTextinGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSimpleTextinId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        simpleTextinApiKey: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The API key for the SimpleTextin service. Stored in encrypted format.',
          }),
        simpleTextinFrom: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The from value for the SimpleTextin service.' })
          .exactOptional(),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportSimpleTextinGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSimpleTextinId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSinch: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportSinchGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportSinchGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSinchId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        sinchAuthToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The auth token for the Sinch service. Stored in encrypted format.',
          }),
        sinchFrom: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The sender for the Sinch service.' }),
        sinchServicePlanId: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The service plan ID for the Sinch service.' }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportSinchGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSinchId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSlack: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportSlackGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportSlackGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSlackId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        slackChannel: z
          .string()
          .max(255)
          .nullable()
          .meta({
            description:
              'The channel (channel, private group, or IM channel to send message to, it can be an encoded ID, or a name) for the Slack service.',
          }),
        slackToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({ description: 'The token for the Slack service. Stored in encrypted format.' }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportSlackGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSlackId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSmsBiuras: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportSmsBiurasGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportSmsBiurasGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSmsBiurasId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        smsBiurasApiKey: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The API key for the SMSBIURAS service. Stored in encrypted format.',
          }),
        smsBiurasFrom: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The sender for the SMSBIURAS service.' }),
        smsBiurasUid: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The client code for the SMSBIURAS service.' }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportSmsBiurasGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSmsBiurasId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSmsFactor: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportSmsFactorGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportSmsFactorGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSmsFactorId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        smsFactorPushType: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The push type for the SMSFactor service.' }),
        smsFactorSender: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The sender value for the SMSFactor service.' }),
        smsFactorToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The token for the SMSFactor service. Stored in encrypted format.',
          }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportSmsFactorGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSmsFactorId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSms77: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportSms77GetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportSms77GetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSms77Id: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        sms77ApiKey: z
          .string()
          .max(1000)
          .nullable()
          .meta({ description: 'The API key for the Sms77 service. Stored in encrypted format.' }),
        sms77From: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The optional sender for the Sms77 service.' })
          .exactOptional(),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportSms77GetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSms77Id: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSmsapi: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportSmsapiGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportSmsapiGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSmsapiId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        smsapiFrom: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The sender name for the SMS API service.' }),
        smsapiToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The API token for the SMS API service. Stored in encrypted format.',
          }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportSmsapiGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSmsapiId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSmsc: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportSmscGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportSmscGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSmscId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        smscFrom: z
          .string()
          .max(255)
          .nullable()
          .meta({
            description: 'The sender (NB: text identity, not a phone number) for the Smsc service.',
          }),
        smscLogin: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The login for the Smsc service.' }),
        smscPassword: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The API password for the Smsc service. Stored in encrypted format.',
          }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportSmscGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSmscId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSmsmode: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportSmsmodeGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportSmsmodeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSmsmodeId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        smsmodeApiKey: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The API key for the Smsmode service. Stored in encrypted format.',
          }),
        smsmodeFrom: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The from value for the Smsmode service.' }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportSmsmodeGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSmsmodeId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSpotHit: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportSpotHitGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportSpotHitGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSpotHitId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        spotHitFrom: z
          .string()
          .max(255)
          .nullable()
          .meta({
            description:
              'The sender (3-11 letters, default is a 5 digits phone number) for the Spot-Hit service.',
          }),
        spotHitToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The API token for the Spot-Hit service. Stored in encrypted format.',
          }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportSpotHitGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSpotHitId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportTelegram: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportTelegramGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportTelegramGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportTelegramId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        telegramChatId: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The chat ID for the Telegram service.' }),
        telegramToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({ description: 'The token for the Telegram service. Stored in encrypted format.' }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportTelegramGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportTelegramId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportTelnyx: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportTelnyxGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportTelnyxGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportTelnyxId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        telnyxApiKey: z
          .string()
          .max(1000)
          .nullable()
          .meta({ description: 'The API key for the Telnyx service. Stored in encrypted format.' }),
        telnyxFrom: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The from value for the Telnyx service.' }),
        telnyxMessagingProfileId: z
          .string()
          .max(255)
          .nullable()
          .meta({
            description:
              'The messaging profile ID (You need this in order to show a name to the recipient instead of just the phone number) for the Telnyx service.',
          }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportTelnyxGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportTelnyxId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportTermii: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportTermiiGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportTermiiGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportTermiiId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        termiiApiKey: z
          .string()
          .max(1000)
          .nullable()
          .meta({ description: 'The API key for the Termii service. Stored in encrypted format.' }),
        termiiChannel: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The channel for the Termii service.' }),
        termiiFrom: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The sender value for the Termii service.' }),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
      }),
    )
    .output(TransportTermiiGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportTermiiId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportTrello: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportTrelloGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportTrelloGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportTrelloId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
        trelloApiKey: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The API key for the Trello service.' }),
        trelloApiToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The API token for the Trello service. Stored in encrypted format.',
          }),
        trelloListId: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The list ID for the Trello service.' }),
      }),
    )
    .output(TransportTrelloGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportTrelloId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportTurboSms: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportTurboSmsGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportTurboSmsGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportTurboSmsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
        turboSmsAuthToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The auth token for the TurboSms service. Stored in encrypted format.',
          }),
        turboSmsFrom: z
          .string()
          .max(255)
          .nullable()
          .meta({
            description:
              'The sender name (should be alphanumeric, max 20 characters and activated in your TurboSms account) for the TurboSms service.',
          }),
      }),
    )
    .output(TransportTurboSmsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportTurboSmsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportTwilio: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportTwilioGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportTwilioGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportTwilioId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
        twilioFrom: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The sender for the Twilio service.' }),
        twilioSid: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The SID for the Twilio service.' }),
        twilioToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({ description: 'The token for the Twilio service. Stored in encrypted format.' }),
      }),
    )
    .output(TransportTwilioGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportTwilioId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportTwitter: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportTwitterGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportTwitterGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportTwitterId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
        twitterAccessToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The access token for the Twitter service. Stored in encrypted format.',
          }),
      }),
    )
    .output(TransportTwitterGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportTwitterId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportVonage: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportVonageGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportVonageGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportVonageId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
        vonageFrom: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The sender for the Vonage service.' }),
        vonageKey: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The key for the Vonage service.' }),
        vonageSecret: z
          .string()
          .max(1000)
          .nullable()
          .meta({ description: 'The secret for the Vonage service. Stored in encrypted format.' }),
      }),
    )
    .output(TransportVonageGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportVonageId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportWebhook: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportWebhookGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportWebhookGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportWebhookId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        httpMethodCode: z
          .string()
          .meta({ description: 'The HTTP request method that must be used.' }),
        mustBeEncryptedValue: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description:
              'An optional and arbitrary secret value that must be stored in encrypted format, such as an access token. In the webhookUrl and/or webhookHeaders fields, use the special ENCRYPTED_VALUE placeholder (must be uppercase), which we will replace with the decrypted secret value when using the transport.',
          })
          .exactOptional(),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
        webhookHeaders: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'The HTTP request headers, if any, for the Webhook service. To use the encrypted value:  E.g., Authorization: Bearer ENCRYPTED_VALUE.',
          })
          .exactOptional(),
        webhookUrl: z
          .url()
          .max(1000)
          .nullable()
          .meta({
            description: 'The URL for the Webhook service.',
            externalDocs: { url: 'https://schema.org/url' },
          }),
      }),
    )
    .output(TransportWebhookGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportWebhookId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportYunpian: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportYunpianGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportYunpianGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportYunpianId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
        yunpianApiKey: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'The API key for the Yunpian service. Stored in encrypted format.',
          }),
      }),
    )
    .output(TransportYunpianGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportYunpianId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportZendesk: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportZendeskGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportZendeskGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportZendeskId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
        zendeskEmail: z
          .email()
          .max(255)
          .nullable()
          .meta({
            description: 'The login email address for the Zendesk service.',
            externalDocs: { url: 'https://schema.org/email' },
          }),
        zendeskHost: z
          .hostname()
          .max(255)
          .nullable()
          .meta({ description: 'The host name for the Zendesk service (domain.zendesk.com).' }),
        zendeskToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({ description: 'The token for the Zendesk service. Stored in encrypted format.' }),
      }),
    )
    .output(TransportZendeskGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportZendeskId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportZulip: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        dataSegmentCode: z.string().exactOptional(),
        'dataSegmentCode[]': z.array(z.string()).exactOptional(),
        partition: z.string().exactOptional(),
        'partition[]': z.array(z.string()).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransportZulipGetSchema))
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
    .input(z.object({ id: z.string() }))
    .output(TransportZulipGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportZulipId: t.procedure
    .input(
      z.object({
        id: z.string(),
        dataSegmentCode: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          })
          .exactOptional(),
        transportName: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the transport.' }),
        zulipChannel: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The channel for the Zulip service.' }),
        zulipEmail: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The email for the Zulip service.' }),
        zulipHost: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The host for the Zulip service.' }),
        zulipToken: z
          .string()
          .max(1000)
          .nullable()
          .meta({ description: 'The token for the Zulip service. Stored in encrypted format.' }),
      }),
    )
    .output(TransportZulipGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportZulipId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUserAccount: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(UserAccountGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserAccountLevelCode: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        'properties[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(UserAccountLevelCodeGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserAccountLevelCodeId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(UserAccountLevelCodeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserAccountId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(UserAccountGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserAccountId: t.procedure
    .input(
      z.object({
        id: z.string(),
        creditsOveragePercentTripSwitch: z
          .int()
          .min(1)
          .max(1000)
          .nullable()
          .meta({
            description:
              "If the credits consumed in the billing period are this percentage above the account plan's included credits, cease further consumption of credits until the end of the billing period. Any integer between 1 and 1,000. Optional. Leave blank for no limit.",
          })
          .exactOptional(),
      }),
    )
    .output(UserAccountGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
