import * as z from 'zod'

export const AlertLogGetSchema = z
  .object({
    alertLogErrorMessage: z
      .string()
      .nullable()
      .meta({ description: 'The reason why the dispatch of the alert failed.' })
      .exactOptional(),
    alertLogMessageId: z
      .string()
      .nullable()
      .meta({
        description:
          'The id of the successfully dispatched message as received from the transport that was used.',
      })
      .exactOptional(),
    alertLogStatusCode: z
      .string()
      .meta({ description: 'The status of the alert log.' })
      .exactOptional(),
    alertService: z
      .string()
      .meta({ description: 'The alert service that is related to this resource.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    monitor: z
      .string()
      .meta({ description: 'The monitor that is related to this resource instance.' })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      })
      .exactOptional(),
    ping: z
      .string()
      .nullable()
      .meta({ description: 'The ping that triggered this resource instance.' })
      .exactOptional(),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    webhookResponseBody: z
      .string()
      .nullable()
      .meta({
        description:
          'The response body returned by a successful request to a webhook URL. Length limited to 1,000 characters.',
      })
      .exactOptional(),
    webhookResponseHeaders: z
      .array(z.string())
      .nullable()
      .meta({
        description: 'The response headers returned by a successful request to a webhook URL.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The AlertLog resource is a chronological record of all the alerts that have been triggered, including the status of each alert.',
    deprecated: false,
  })

export type AlertLogGetSchema = z.infer<typeof AlertLogGetSchema>

export const AlertLogJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    alertLogErrorMessage: z
      .string()
      .nullable()
      .meta({ description: 'The reason why the dispatch of the alert failed.' })
      .exactOptional(),
    alertLogMessageId: z
      .string()
      .nullable()
      .meta({
        description:
          'The id of the successfully dispatched message as received from the transport that was used.',
      })
      .exactOptional(),
    alertLogStatusCode: z
      .string()
      .meta({ description: 'The status of the alert log.' })
      .exactOptional(),
    alertService: z
      .string()
      .meta({ description: 'The alert service that is related to this resource.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    monitor: z
      .string()
      .meta({ description: 'The monitor that is related to this resource instance.' })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      })
      .exactOptional(),
    ping: z
      .string()
      .nullable()
      .meta({ description: 'The ping that triggered this resource instance.' })
      .exactOptional(),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    webhookResponseBody: z
      .string()
      .nullable()
      .meta({
        description:
          'The response body returned by a successful request to a webhook URL. Length limited to 1,000 characters.',
      })
      .exactOptional(),
    webhookResponseHeaders: z
      .array(z.string())
      .nullable()
      .meta({
        description: 'The response headers returned by a successful request to a webhook URL.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The AlertLog resource is a chronological record of all the alerts that have been triggered, including the status of each alert.',
    deprecated: false,
  })

export type AlertLogJsonldGetSchema = z.infer<typeof AlertLogJsonldGetSchema>

export const AlertLogStatusCodeGetSchema = z
  .object({ id: z.string().meta({ readOnly: true }).exactOptional() })
  .meta({
    description:
      'The AlertLogStatusCode resource is a set of codes that describes the outcomes of the dispatching of an alert.',
    deprecated: false,
  })

export type AlertLogStatusCodeGetSchema = z.infer<typeof AlertLogStatusCodeGetSchema>

export const AlertLogStatusCodeJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    id: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({
    description:
      'The AlertLogStatusCode resource is a set of codes that describes the outcomes of the dispatching of an alert.',
    deprecated: false,
  })

export type AlertLogStatusCodeJsonldGetSchema = z.infer<typeof AlertLogStatusCodeJsonldGetSchema>

export const AlertServiceGetSchema = z
  .object({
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
    alertServiceTransportCode: z
      .string()
      .nullable()
      .meta({ description: 'The transport of the alert service.' }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    creditsPerTransportAlert: z
      .int()
      .default(1)
      .meta({
        description:
          'The phone number where alerts will be sent. Ensure that the number format complies with the external transport service that will send the alert.',
        examples: [1],
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    mediaObjects: z
      .array(z.string())
      .meta({
        description:
          'Media objects that must be sent with each alert. Only applicable when you use your own email alert services.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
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
  })
  .meta({
    description:
      'The AlertService resource is a collection of services that can be used to dispatch an alert. Each alert service uses a distinct message transport.',
    deprecated: false,
  })

export type AlertServiceGetSchema = z.infer<typeof AlertServiceGetSchema>

export const AlertServicePostSchema = z
  .object({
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
    alertServiceTransportCode: z
      .string()
      .nullable()
      .meta({ description: 'The transport of the alert service.' }),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    mediaObjects: z
      .array(z.string())
      .meta({
        description:
          'Media objects that must be sent with each alert. Only applicable when you use your own email alert services.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The AlertService resource is a collection of services that can be used to dispatch an alert. Each alert service uses a distinct message transport.',
    deprecated: false,
  })

export type AlertServicePostSchema = z.infer<typeof AlertServicePostSchema>

export const AlertServicePutSchema = z
  .object({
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The AlertService resource is a collection of services that can be used to dispatch an alert. Each alert service uses a distinct message transport.',
    deprecated: false,
  })

export type AlertServicePutSchema = z.infer<typeof AlertServicePutSchema>

export const AlertServiceJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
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
    alertServiceTransportCode: z
      .string()
      .nullable()
      .meta({ description: 'The transport of the alert service.' }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    creditsPerTransportAlert: z
      .int()
      .default(1)
      .meta({
        description:
          'The phone number where alerts will be sent. Ensure that the number format complies with the external transport service that will send the alert.',
        examples: [1],
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    mediaObjects: z
      .array(z.string())
      .meta({
        description:
          'Media objects that must be sent with each alert. Only applicable when you use your own email alert services.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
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
  })
  .meta({
    description:
      'The AlertService resource is a collection of services that can be used to dispatch an alert. Each alert service uses a distinct message transport.',
    deprecated: false,
  })

export type AlertServiceJsonldGetSchema = z.infer<typeof AlertServiceJsonldGetSchema>

export const AlertServiceJsonldPostSchema = z
  .object({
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
    alertServiceTransportCode: z
      .string()
      .nullable()
      .meta({ description: 'The transport of the alert service.' }),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    mediaObjects: z
      .array(z.string())
      .meta({
        description:
          'Media objects that must be sent with each alert. Only applicable when you use your own email alert services.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The AlertService resource is a collection of services that can be used to dispatch an alert. Each alert service uses a distinct message transport.',
    deprecated: false,
  })

export type AlertServiceJsonldPostSchema = z.infer<typeof AlertServiceJsonldPostSchema>

export const AlertServiceJsonldPutSchema = z
  .object({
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The AlertService resource is a collection of services that can be used to dispatch an alert. Each alert service uses a distinct message transport.',
    deprecated: false,
  })

export type AlertServiceJsonldPutSchema = z.infer<typeof AlertServiceJsonldPutSchema>

export const AlertServiceTransportCodeGetSchema = z
  .object({
    codeName: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({
    description:
      'The AlertServiceTransportCode resource is a set of codes that describes the type of transport that is used by an alert service.',
    deprecated: false,
  })

export type AlertServiceTransportCodeGetSchema = z.infer<typeof AlertServiceTransportCodeGetSchema>

export const AlertServiceTransportCodeJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    codeName: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({
    description:
      'The AlertServiceTransportCode resource is a set of codes that describes the type of transport that is used by an alert service.',
    deprecated: false,
  })

export type AlertServiceTransportCodeJsonldGetSchema = z.infer<
  typeof AlertServiceTransportCodeJsonldGetSchema
>

export const CreditsConsumptionGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      })
      .exactOptional(),
    creditsConsumptionEventCode: z
      .string()
      .nullable()
      .meta({ description: 'The type of event that consumed the credits.', readOnly: true })
      .exactOptional(),
    creditsConsumptionNotes: z
      .string()
      .nullable()
      .meta({ description: 'Notes that add additional information to the resource.' })
      .exactOptional(),
    creditsEventId: z
      .uuid()
      .nullable()
      .meta({
        description:
          'The ID of the event (Ping resource or AlertLog resource) that consumed the credits.',
      })
      .exactOptional(),
    creditsEventIri: z
      .string()
      .nullable()
      .meta({ description: 'The IRI of the event that is related to this resource.' })
      .exactOptional(),
    creditsUsed: z
      .string()
      .nullable()
      .meta({ description: 'The number of credits that were consumed.', readOnly: true })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'The CreditsConsumption resource is a chronological record of all the credits that have been consumed, including the reason for the consumption.',
    deprecated: false,
  })

export type CreditsConsumptionGetSchema = z.infer<typeof CreditsConsumptionGetSchema>

export const CreditsConsumptionJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      })
      .exactOptional(),
    creditsConsumptionEventCode: z
      .string()
      .nullable()
      .meta({ description: 'The type of event that consumed the credits.', readOnly: true })
      .exactOptional(),
    creditsConsumptionNotes: z
      .string()
      .nullable()
      .meta({ description: 'Notes that add additional information to the resource.' })
      .exactOptional(),
    creditsEventId: z
      .uuid()
      .nullable()
      .meta({
        description:
          'The ID of the event (Ping resource or AlertLog resource) that consumed the credits.',
      })
      .exactOptional(),
    creditsEventIri: z
      .string()
      .nullable()
      .meta({ description: 'The IRI of the event that is related to this resource.' })
      .exactOptional(),
    creditsUsed: z
      .string()
      .nullable()
      .meta({ description: 'The number of credits that were consumed.', readOnly: true })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'The CreditsConsumption resource is a chronological record of all the credits that have been consumed, including the reason for the consumption.',
    deprecated: false,
  })

export type CreditsConsumptionJsonldGetSchema = z.infer<typeof CreditsConsumptionJsonldGetSchema>

export const HttpMethodCodeGetSchema = z
  .object({
    codeName: z
      .string()
      .meta({ description: 'The name of the code.', readOnly: true })
      .exactOptional(),
    id: z
      .string()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The HttpMethodCode resource is a set of codes that describes the possible methods that can used used when making an HTTP request.',
    deprecated: false,
  })

export type HttpMethodCodeGetSchema = z.infer<typeof HttpMethodCodeGetSchema>

export const HttpMethodCodeJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    codeName: z
      .string()
      .meta({ description: 'The name of the code.', readOnly: true })
      .exactOptional(),
    id: z
      .string()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The HttpMethodCode resource is a set of codes that describes the possible methods that can used used when making an HTTP request.',
    deprecated: false,
  })

export type HttpMethodCodeJsonldGetSchema = z.infer<typeof HttpMethodCodeJsonldGetSchema>

export const MediaObjectGetSchema = z
  .object({
    contentUrl: z
      .string()
      .nullable()
      .meta({ description: 'Where the media file can be accessed.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    fileSize: z
      .int()
      .nullable()
      .meta({ description: 'The size of the media file.' })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    keywords: z
      .string()
      .max(100)
      .nullable()
      .meta({
        description:
          'A string of keywords that can be used to search for a resource. Max 100 characters.',
      })
      .exactOptional(),
    mimeType: z
      .string()
      .nullable()
      .meta({ description: 'The mime type of the media file.' })
      .exactOptional(),
    originalName: z
      .string()
      .nullable()
      .meta({ description: 'The original name of the media file.' })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The MediaObject resource is a collection of media objects that can be attached to alerts that are dispatched via an email transport.',
    deprecated: false,
  })

export type MediaObjectGetSchema = z.infer<typeof MediaObjectGetSchema>

export const MediaObjectJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    contentUrl: z
      .string()
      .nullable()
      .meta({ description: 'Where the media file can be accessed.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    fileSize: z
      .int()
      .nullable()
      .meta({ description: 'The size of the media file.' })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    keywords: z
      .string()
      .max(100)
      .nullable()
      .meta({
        description:
          'A string of keywords that can be used to search for a resource. Max 100 characters.',
      })
      .exactOptional(),
    mimeType: z
      .string()
      .nullable()
      .meta({ description: 'The mime type of the media file.' })
      .exactOptional(),
    originalName: z
      .string()
      .nullable()
      .meta({ description: 'The original name of the media file.' })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The MediaObject resource is a collection of media objects that can be attached to alerts that are dispatched via an email transport.',
    deprecated: false,
  })

export type MediaObjectJsonldGetSchema = z.infer<typeof MediaObjectJsonldGetSchema>

export const MonitorGetSchema = z
  .object({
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
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    humanizedInterval: z
      .string()
      .nullable()
      .meta({
        description: 'The expected ping / run interval of this monitor in human readable form.',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    internalMonitorName: z
      .string()
      .meta({
        description:
          'The internal name of the monitor. This name is used in alerts when you use the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. The monitorName field is used when you use your own alert services.',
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
    lastPingAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'When the last ping was received. This date-time is in the UTC timezone.',
      })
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
    monitorStatusCode: z
      .string()
      .meta({ description: 'The status of the monitor.' })
      .exactOptional(),
    monitorTypeCode: z.string().nullable().meta({ description: 'The type of the monitor.' }),
    nextPingAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'When the next ping is expected. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    pingSecret: z
      .string()
      .meta({
        description:
          'A secret key that can be sent in the X_PING_SECRET HTTP request header of a ping for additional security. Sending the secret is recommended for unauthenticated ping requests. It is redundant for OAuth authenticated ping requests that have the "Authorization: Bearer" header.',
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
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    startMonitorAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'When to start the Regular Interval type monitor or Heartbeat type monitor, or when to send the first alert of the Scheduled Repeatable Alert monitor. Cannot be blank for a Regular Interval, Heartbeat, or Scheduled Repeatable Alert type monitor, must be blank for other monitors types. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored.',
      })
      .exactOptional(),
    startMonitorAtUtc: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The startMonitorAt date-time in the UTC timezone.' })
      .exactOptional(),
    systemMessages: z
      .array(z.string())
      .meta({ description: 'Service notes regarding the resource.' })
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
  })
  .meta({
    description:
      'The Monitor resource is a collection of services that monitor the presence and/or absence of pings, and follow sets of rules to dispatch or not dispatch alerts.',
    deprecated: false,
  })

export type MonitorGetSchema = z.infer<typeof MonitorGetSchema>

export const MonitorPostSchema = z
  .object({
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    monitorTypeCode: z.string().nullable().meta({ description: 'The type of the monitor.' }),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The Monitor resource is a collection of services that monitor the presence and/or absence of pings, and follow sets of rules to dispatch or not dispatch alerts.',
    deprecated: false,
  })

export type MonitorPostSchema = z.infer<typeof MonitorPostSchema>

export const MonitorPutSchema = z
  .object({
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The Monitor resource is a collection of services that monitor the presence and/or absence of pings, and follow sets of rules to dispatch or not dispatch alerts.',
    deprecated: false,
  })

export type MonitorPutSchema = z.infer<typeof MonitorPutSchema>

export const MonitorJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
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
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    humanizedInterval: z
      .string()
      .nullable()
      .meta({
        description: 'The expected ping / run interval of this monitor in human readable form.',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    internalMonitorName: z
      .string()
      .meta({
        description:
          'The internal name of the monitor. This name is used in alerts when you use the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. The monitorName field is used when you use your own alert services.',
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
    lastPingAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'When the last ping was received. This date-time is in the UTC timezone.',
      })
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
    monitorStatusCode: z
      .string()
      .meta({ description: 'The status of the monitor.' })
      .exactOptional(),
    monitorTypeCode: z.string().nullable().meta({ description: 'The type of the monitor.' }),
    nextPingAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'When the next ping is expected. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    pingSecret: z
      .string()
      .meta({
        description:
          'A secret key that can be sent in the X_PING_SECRET HTTP request header of a ping for additional security. Sending the secret is recommended for unauthenticated ping requests. It is redundant for OAuth authenticated ping requests that have the "Authorization: Bearer" header.',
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
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    startMonitorAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'When to start the Regular Interval type monitor or Heartbeat type monitor, or when to send the first alert of the Scheduled Repeatable Alert monitor. Cannot be blank for a Regular Interval, Heartbeat, or Scheduled Repeatable Alert type monitor, must be blank for other monitors types. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored.',
      })
      .exactOptional(),
    startMonitorAtUtc: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The startMonitorAt date-time in the UTC timezone.' })
      .exactOptional(),
    systemMessages: z
      .array(z.string())
      .meta({ description: 'Service notes regarding the resource.' })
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
  })
  .meta({
    description:
      'The Monitor resource is a collection of services that monitor the presence and/or absence of pings, and follow sets of rules to dispatch or not dispatch alerts.',
    deprecated: false,
  })

export type MonitorJsonldGetSchema = z.infer<typeof MonitorJsonldGetSchema>

export const MonitorJsonldPostSchema = z
  .object({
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    monitorTypeCode: z.string().nullable().meta({ description: 'The type of the monitor.' }),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The Monitor resource is a collection of services that monitor the presence and/or absence of pings, and follow sets of rules to dispatch or not dispatch alerts.',
    deprecated: false,
  })

export type MonitorJsonldPostSchema = z.infer<typeof MonitorJsonldPostSchema>

export const MonitorJsonldPutSchema = z
  .object({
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The Monitor resource is a collection of services that monitor the presence and/or absence of pings, and follow sets of rules to dispatch or not dispatch alerts.',
    deprecated: false,
  })

export type MonitorJsonldPutSchema = z.infer<typeof MonitorJsonldPutSchema>

export const MonitorStatusCodeGetSchema = z
  .object({
    codeDescription: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({
    description:
      'The MonitorStatusCode resource is a set of codes that describes the possible statuses of a monitor.',
    deprecated: false,
  })

export type MonitorStatusCodeGetSchema = z.infer<typeof MonitorStatusCodeGetSchema>

export const MonitorStatusCodeJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    codeDescription: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({
    description:
      'The MonitorStatusCode resource is a set of codes that describes the possible statuses of a monitor.',
    deprecated: false,
  })

export type MonitorStatusCodeJsonldGetSchema = z.infer<typeof MonitorStatusCodeJsonldGetSchema>

export const MonitorStatusLogGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    monitor: z
      .string()
      .meta({ description: 'The monitor that is related to this resource instance.' })
      .exactOptional(),
    monitorStatusCode: z
      .string()
      .meta({ description: 'The status of the monitor.' })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      })
      .exactOptional(),
    ping: z
      .string()
      .nullable()
      .meta({ description: 'The ping that triggered this resource instance.' })
      .exactOptional(),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The MonitorStatusLog resource is a chronological record of all the changes in status that monitors have undergone.',
    deprecated: false,
  })

export type MonitorStatusLogGetSchema = z.infer<typeof MonitorStatusLogGetSchema>

export const MonitorStatusLogJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    monitor: z
      .string()
      .meta({ description: 'The monitor that is related to this resource instance.' })
      .exactOptional(),
    monitorStatusCode: z
      .string()
      .meta({ description: 'The status of the monitor.' })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      })
      .exactOptional(),
    ping: z
      .string()
      .nullable()
      .meta({ description: 'The ping that triggered this resource instance.' })
      .exactOptional(),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The MonitorStatusLog resource is a chronological record of all the changes in status that monitors have undergone.',
    deprecated: false,
  })

export type MonitorStatusLogJsonldGetSchema = z.infer<typeof MonitorStatusLogJsonldGetSchema>

export const MonitorTypeCodeGetSchema = z
  .object({
    codeDescription: z.string().meta({ readOnly: true }).exactOptional(),
    codeDescriptionExpanded: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({
    description:
      'The MonitorTypeCode resource is a set of codes that describes the different types of monitors that are available.',
    deprecated: false,
  })

export type MonitorTypeCodeGetSchema = z.infer<typeof MonitorTypeCodeGetSchema>

export const MonitorTypeCodeJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    codeDescription: z.string().meta({ readOnly: true }).exactOptional(),
    codeDescriptionExpanded: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({
    description:
      'The MonitorTypeCode resource is a set of codes that describes the different types of monitors that are available.',
    deprecated: false,
  })

export type MonitorTypeCodeJsonldGetSchema = z.infer<typeof MonitorTypeCodeJsonldGetSchema>

export const PartitionGetSchema = z
  .object({
    alertServices: z
      .array(z.string())
      .meta({ description: 'The alert services that are related to this resource.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    monitors: z
      .array(z.string())
      .meta({ description: 'The monitors that are associated with this partition.' })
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
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    teamInvitations: z
      .array(z.string())
      .meta({ description: 'The team invitations that are related to this resource.' })
      .exactOptional(),
    teamMembers: z
      .array(z.string())
      .meta({ description: 'The team members of this resource.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The Partition resource is a collection of siloed monitor and alert environments in the user account.',
    deprecated: false,
  })

export type PartitionGetSchema = z.infer<typeof PartitionGetSchema>

export const PartitionPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The Partition resource is a collection of siloed monitor and alert environments in the user account.',
    deprecated: false,
  })

export type PartitionPostSchema = z.infer<typeof PartitionPostSchema>

export const PartitionPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The Partition resource is a collection of siloed monitor and alert environments in the user account.',
    deprecated: false,
  })

export type PartitionPutSchema = z.infer<typeof PartitionPutSchema>

export const PartitionJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    alertServices: z
      .array(z.string())
      .meta({ description: 'The alert services that are related to this resource.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    monitors: z
      .array(z.string())
      .meta({ description: 'The monitors that are associated with this partition.' })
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
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    teamInvitations: z
      .array(z.string())
      .meta({ description: 'The team invitations that are related to this resource.' })
      .exactOptional(),
    teamMembers: z
      .array(z.string())
      .meta({ description: 'The team members of this resource.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The Partition resource is a collection of siloed monitor and alert environments in the user account.',
    deprecated: false,
  })

export type PartitionJsonldGetSchema = z.infer<typeof PartitionJsonldGetSchema>

export const PartitionJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The Partition resource is a collection of siloed monitor and alert environments in the user account.',
    deprecated: false,
  })

export type PartitionJsonldPostSchema = z.infer<typeof PartitionJsonldPostSchema>

export const PartitionJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The Partition resource is a collection of siloed monitor and alert environments in the user account.',
    deprecated: false,
  })

export type PartitionJsonldPutSchema = z.infer<typeof PartitionJsonldPutSchema>

export const PingGetSchema = z
  .object({
    alertLogs: z
      .array(z.string())
      .meta({ description: 'The alert logs that are related to this resource instance.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    expectNextPingAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'When to expect the next ping for a Last Ping monitor type. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored. Supply either "expectNextPingAt", or "expectNextPingAtEpoch", or a X_NEXT_PING request header, not more than one of those options. Must be blank for other monitor types.',
      })
      .exactOptional(),
    expectNextPingAtEpoch: z
      .int()
      .nullable()
      .meta({
        description:
          'When to expect the next ping for a Last Ping monitor type, expressed in epoch timestamp format. Supply either "expectNextPingAt", or "expectNextPingAtEpoch", or a X_NEXT_PING request header, not more than one of those options. Must be blank for other monitor types.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    ipAddress: z
      .string()
      .nullable()
      .meta({ description: 'The IP address where this resource originated.' })
      .exactOptional(),
    monitor: z
      .string()
      .meta({ description: 'The monitor that is related to this resource instance.' }),
    monitorStatusLog: z
      .string()
      .nullable()
      .meta({ description: 'The monitor status that resulted from the ping.' })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      })
      .exactOptional(),
    pingCustomCode: z
      .string()
      .nullable()
      .meta({
        description:
          'The client-supplied custom code that is appended to the ping. Only the first 10 characters are used and saved.',
      })
      .exactOptional(),
    pingCustomPayload: z
      .string()
      .nullable()
      .meta({
        description:
          "The client-supplied custom payload that is saved with the ping. Only the first 100 characters are saved. This value overrides the value of an monitor's alert payload, if the ping results in an alert.",
      })
      .exactOptional(),
    pingMethodCode: z.string().meta({ description: 'The method of the ping.' }).exactOptional(),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The Ping resource is a collection of pings that have been sent to monitors in the user account.',
    deprecated: false,
  })

export type PingGetSchema = z.infer<typeof PingGetSchema>

export const PingPostSchema = z
  .object({
    expectNextPingAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'When to expect the next ping for a Last Ping monitor type. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored. Supply either "expectNextPingAt", or "expectNextPingAtEpoch", or a X_NEXT_PING request header, not more than one of those options. Must be blank for other monitor types.',
      })
      .exactOptional(),
    expectNextPingAtEpoch: z
      .int()
      .nullable()
      .meta({
        description:
          'When to expect the next ping for a Last Ping monitor type, expressed in epoch timestamp format. Supply either "expectNextPingAt", or "expectNextPingAtEpoch", or a X_NEXT_PING request header, not more than one of those options. Must be blank for other monitor types.',
      })
      .exactOptional(),
    monitor: z
      .string()
      .meta({ description: 'The monitor that is related to this resource instance.' }),
    pingCustomCode: z
      .string()
      .nullable()
      .meta({
        description:
          'The client-supplied custom code that is appended to the ping. Only the first 10 characters are used and saved.',
      })
      .exactOptional(),
    pingCustomPayload: z
      .string()
      .nullable()
      .meta({
        description:
          "The client-supplied custom payload that is saved with the ping. Only the first 100 characters are saved. This value overrides the value of an monitor's alert payload, if the ping results in an alert.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The Ping resource is a collection of pings that have been sent to monitors in the user account.',
    deprecated: false,
  })

export type PingPostSchema = z.infer<typeof PingPostSchema>

export const PingJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    alertLogs: z
      .array(z.string())
      .meta({ description: 'The alert logs that are related to this resource instance.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    expectNextPingAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'When to expect the next ping for a Last Ping monitor type. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored. Supply either "expectNextPingAt", or "expectNextPingAtEpoch", or a X_NEXT_PING request header, not more than one of those options. Must be blank for other monitor types.',
      })
      .exactOptional(),
    expectNextPingAtEpoch: z
      .int()
      .nullable()
      .meta({
        description:
          'When to expect the next ping for a Last Ping monitor type, expressed in epoch timestamp format. Supply either "expectNextPingAt", or "expectNextPingAtEpoch", or a X_NEXT_PING request header, not more than one of those options. Must be blank for other monitor types.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    ipAddress: z
      .string()
      .nullable()
      .meta({ description: 'The IP address where this resource originated.' })
      .exactOptional(),
    monitor: z
      .string()
      .meta({ description: 'The monitor that is related to this resource instance.' }),
    monitorStatusLog: z
      .string()
      .nullable()
      .meta({ description: 'The monitor status that resulted from the ping.' })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      })
      .exactOptional(),
    pingCustomCode: z
      .string()
      .nullable()
      .meta({
        description:
          'The client-supplied custom code that is appended to the ping. Only the first 10 characters are used and saved.',
      })
      .exactOptional(),
    pingCustomPayload: z
      .string()
      .nullable()
      .meta({
        description:
          "The client-supplied custom payload that is saved with the ping. Only the first 100 characters are saved. This value overrides the value of an monitor's alert payload, if the ping results in an alert.",
      })
      .exactOptional(),
    pingMethodCode: z.string().meta({ description: 'The method of the ping.' }).exactOptional(),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The Ping resource is a collection of pings that have been sent to monitors in the user account.',
    deprecated: false,
  })

export type PingJsonldGetSchema = z.infer<typeof PingJsonldGetSchema>

export const PingJsonldPostSchema = z
  .object({
    expectNextPingAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'When to expect the next ping for a Last Ping monitor type. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored. Supply either "expectNextPingAt", or "expectNextPingAtEpoch", or a X_NEXT_PING request header, not more than one of those options. Must be blank for other monitor types.',
      })
      .exactOptional(),
    expectNextPingAtEpoch: z
      .int()
      .nullable()
      .meta({
        description:
          'When to expect the next ping for a Last Ping monitor type, expressed in epoch timestamp format. Supply either "expectNextPingAt", or "expectNextPingAtEpoch", or a X_NEXT_PING request header, not more than one of those options. Must be blank for other monitor types.',
      })
      .exactOptional(),
    monitor: z
      .string()
      .meta({ description: 'The monitor that is related to this resource instance.' }),
    pingCustomCode: z
      .string()
      .nullable()
      .meta({
        description:
          'The client-supplied custom code that is appended to the ping. Only the first 10 characters are used and saved.',
      })
      .exactOptional(),
    pingCustomPayload: z
      .string()
      .nullable()
      .meta({
        description:
          "The client-supplied custom payload that is saved with the ping. Only the first 100 characters are saved. This value overrides the value of an monitor's alert payload, if the ping results in an alert.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The Ping resource is a collection of pings that have been sent to monitors in the user account.',
    deprecated: false,
  })

export type PingJsonldPostSchema = z.infer<typeof PingJsonldPostSchema>

export const PingMethodCodeGetSchema = z
  .object({
    codeName: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({
    description:
      'The PingMethodCode resource is a set of codes that describes the different methods of sending pings.',
    deprecated: false,
  })

export type PingMethodCodeGetSchema = z.infer<typeof PingMethodCodeGetSchema>

export const PingMethodCodeJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    codeName: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({
    description:
      'The PingMethodCode resource is a set of codes that describes the different methods of sending pings.',
    deprecated: false,
  })

export type PingMethodCodeJsonldGetSchema = z.infer<typeof PingMethodCodeJsonldGetSchema>

export const TeamInvitationGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    inviteeEmail: z
      .email()
      .nullable()
      .meta({
        description: 'The email address of the person that is being invited.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
    inviteeFirstName: z
      .string()
      .nullable()
      .meta({ description: 'The first name of the person that is being invited.' }),
    inviteeLastName: z
      .string()
      .nullable()
      .meta({ description: 'The last name of the person that is being invited.' }),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    statusAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the current status too effect. This date-time is in the UTC timezone. ',
      })
      .exactOptional(),
    teamInvitationStatus: z
      .string()
      .meta({ description: 'The current status of the invitation.', readOnly: true })
      .exactOptional(),
    teamMemberRoleCode: z
      .string()
      .meta({ description: 'The role of the team member on the team.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The TeamInvitation resource is a collection of invitations that have been sent to people to become team members of partitions.',
    deprecated: false,
  })

export type TeamInvitationGetSchema = z.infer<typeof TeamInvitationGetSchema>

export const TeamInvitationPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    inviteeEmail: z
      .email()
      .nullable()
      .meta({
        description: 'The email address of the person that is being invited.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
    inviteeFirstName: z
      .string()
      .nullable()
      .meta({ description: 'The first name of the person that is being invited.' }),
    inviteeLastName: z
      .string()
      .nullable()
      .meta({ description: 'The last name of the person that is being invited.' }),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    teamMemberRoleCode: z
      .string()
      .meta({ description: 'The role of the team member on the team.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The TeamInvitation resource is a collection of invitations that have been sent to people to become team members of partitions.',
    deprecated: false,
  })

export type TeamInvitationPostSchema = z.infer<typeof TeamInvitationPostSchema>

export const TeamInvitationJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    inviteeEmail: z
      .email()
      .nullable()
      .meta({
        description: 'The email address of the person that is being invited.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
    inviteeFirstName: z
      .string()
      .nullable()
      .meta({ description: 'The first name of the person that is being invited.' }),
    inviteeLastName: z
      .string()
      .nullable()
      .meta({ description: 'The last name of the person that is being invited.' }),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    statusAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the current status too effect. This date-time is in the UTC timezone. ',
      })
      .exactOptional(),
    teamInvitationStatus: z
      .string()
      .meta({ description: 'The current status of the invitation.', readOnly: true })
      .exactOptional(),
    teamMemberRoleCode: z
      .string()
      .meta({ description: 'The role of the team member on the team.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The TeamInvitation resource is a collection of invitations that have been sent to people to become team members of partitions.',
    deprecated: false,
  })

export type TeamInvitationJsonldGetSchema = z.infer<typeof TeamInvitationJsonldGetSchema>

export const TeamInvitationJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    inviteeEmail: z
      .email()
      .nullable()
      .meta({
        description: 'The email address of the person that is being invited.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
    inviteeFirstName: z
      .string()
      .nullable()
      .meta({ description: 'The first name of the person that is being invited.' }),
    inviteeLastName: z
      .string()
      .nullable()
      .meta({ description: 'The last name of the person that is being invited.' }),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    teamMemberRoleCode: z
      .string()
      .meta({ description: 'The role of the team member on the team.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The TeamInvitation resource is a collection of invitations that have been sent to people to become team members of partitions.',
    deprecated: false,
  })

export type TeamInvitationJsonldPostSchema = z.infer<typeof TeamInvitationJsonldPostSchema>

export const TeamMemberGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      })
      .exactOptional(),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    teamMemberRoleCode: z
      .string()
      .nullable()
      .meta({ description: 'The role of the team member on the team.' }),
    userAccount: z
      .string()
      .meta({ description: 'The user account that is related to this resource.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The TeamMember resource is a collection of active team members of the partitions in a user account.',
    deprecated: false,
  })

export type TeamMemberGetSchema = z.infer<typeof TeamMemberGetSchema>

export const TeamMemberPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    teamMemberRoleCode: z
      .string()
      .nullable()
      .meta({ description: 'The role of the team member on the team.' }),
  })
  .meta({
    description:
      'The TeamMember resource is a collection of active team members of the partitions in a user account.',
    deprecated: false,
  })

export type TeamMemberPutSchema = z.infer<typeof TeamMemberPutSchema>

export const TeamMemberJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      })
      .exactOptional(),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    teamMemberRoleCode: z
      .string()
      .nullable()
      .meta({ description: 'The role of the team member on the team.' }),
    userAccount: z
      .string()
      .meta({ description: 'The user account that is related to this resource.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The TeamMember resource is a collection of active team members of the partitions in a user account.',
    deprecated: false,
  })

export type TeamMemberJsonldGetSchema = z.infer<typeof TeamMemberJsonldGetSchema>

export const TeamMemberJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    teamMemberRoleCode: z
      .string()
      .nullable()
      .meta({ description: 'The role of the team member on the team.' }),
  })
  .meta({
    description:
      'The TeamMember resource is a collection of active team members of the partitions in a user account.',
    deprecated: false,
  })

export type TeamMemberJsonldPutSchema = z.infer<typeof TeamMemberJsonldPutSchema>

export const TeamMemberRoleCodeGetSchema = z
  .object({
    codeDescription: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({
    description:
      'The TeamMemberRoleCode resource is a set of codes that describes the different roles that can be assigned to team members of partitions.',
    deprecated: false,
  })

export type TeamMemberRoleCodeGetSchema = z.infer<typeof TeamMemberRoleCodeGetSchema>

export const TeamMemberRoleCodeJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    codeDescription: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({
    description:
      'The TeamMemberRoleCode resource is a set of codes that describes the different roles that can be assigned to team members of partitions.',
    deprecated: false,
  })

export type TeamMemberRoleCodeJsonldGetSchema = z.infer<typeof TeamMemberRoleCodeJsonldGetSchema>

export const TimezoneCodeGetSchema = z
  .object({
    codeName: z
      .string()
      .meta({ description: 'The name of the code.', readOnly: true })
      .exactOptional(),
    id: z
      .string()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.' })
      .exactOptional(),
    offsetFromUtc: z
      .number()
      .meta({ description: 'The numeric offset from the UTC timezone.', readOnly: true })
      .exactOptional(),
    timezoneDateString: z
      .string()
      .meta({
        description:
          'The text offset from the UTC timezone that forms part of the ISO 8601 date time format.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The TimezoneCode resource is a set of codes that describes the different international timezones.',
    deprecated: false,
  })

export type TimezoneCodeGetSchema = z.infer<typeof TimezoneCodeGetSchema>

export const TimezoneCodeJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    codeName: z
      .string()
      .meta({ description: 'The name of the code.', readOnly: true })
      .exactOptional(),
    id: z
      .string()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.' })
      .exactOptional(),
    offsetFromUtc: z
      .number()
      .meta({ description: 'The numeric offset from the UTC timezone.', readOnly: true })
      .exactOptional(),
    timezoneDateString: z
      .string()
      .meta({
        description:
          'The text offset from the UTC timezone that forms part of the ISO 8601 date time format.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The TimezoneCode resource is a set of codes that describes the different international timezones.',
    deprecated: false,
  })

export type TimezoneCodeJsonldGetSchema = z.infer<typeof TimezoneCodeJsonldGetSchema>

export const TransportAlertaGetSchema = z
  .object({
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
      .meta({ description: 'The host name for the Alerta service (omit the "https://" part).' }),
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
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportAlerta resource is a collection of transports that carry dispatched alerts to the external Alerta service.',
    deprecated: false,
  })

export type TransportAlertaGetSchema = z.infer<typeof TransportAlertaGetSchema>

export const TransportAlertaPostSchema = z
  .object({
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
      .meta({ description: 'The host name for the Alerta service (omit the "https://" part).' }),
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportAlerta resource is a collection of transports that carry dispatched alerts to the external Alerta service.',
    deprecated: false,
  })

export type TransportAlertaPostSchema = z.infer<typeof TransportAlertaPostSchema>

export const TransportAlertaPutSchema = z
  .object({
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
      .meta({ description: 'The host name for the Alerta service (omit the "https://" part).' }),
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportAlerta resource is a collection of transports that carry dispatched alerts to the external Alerta service.',
    deprecated: false,
  })

export type TransportAlertaPutSchema = z.infer<typeof TransportAlertaPutSchema>

export const TransportAlertaJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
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
      .meta({ description: 'The host name for the Alerta service (omit the "https://" part).' }),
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
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportAlerta resource is a collection of transports that carry dispatched alerts to the external Alerta service.',
    deprecated: false,
  })

export type TransportAlertaJsonldGetSchema = z.infer<typeof TransportAlertaJsonldGetSchema>

export const TransportAlertaJsonldPostSchema = z
  .object({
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
      .meta({ description: 'The host name for the Alerta service (omit the "https://" part).' }),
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportAlerta resource is a collection of transports that carry dispatched alerts to the external Alerta service.',
    deprecated: false,
  })

export type TransportAlertaJsonldPostSchema = z.infer<typeof TransportAlertaJsonldPostSchema>

export const TransportAlertaJsonldPutSchema = z
  .object({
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
      .meta({ description: 'The host name for the Alerta service (omit the "https://" part).' }),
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportAlerta resource is a collection of transports that carry dispatched alerts to the external Alerta service.',
    deprecated: false,
  })

export type TransportAlertaJsonldPutSchema = z.infer<typeof TransportAlertaJsonldPutSchema>

export const TransportAllMySmsGetSchema = z
  .object({
    allMySmsApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the Allmysms service. Stored in encrypted format.' }),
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
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportAllMySms resource is a collection of transports that carry dispatched alerts to the external Allmysms service.',
    deprecated: false,
  })

export type TransportAllMySmsGetSchema = z.infer<typeof TransportAllMySmsGetSchema>

export const TransportAllMySmsPostSchema = z
  .object({
    allMySmsApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the Allmysms service. Stored in encrypted format.' }),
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportAllMySms resource is a collection of transports that carry dispatched alerts to the external Allmysms service.',
    deprecated: false,
  })

export type TransportAllMySmsPostSchema = z.infer<typeof TransportAllMySmsPostSchema>

export const TransportAllMySmsPutSchema = z
  .object({
    allMySmsApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the Allmysms service. Stored in encrypted format.' }),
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportAllMySms resource is a collection of transports that carry dispatched alerts to the external Allmysms service.',
    deprecated: false,
  })

export type TransportAllMySmsPutSchema = z.infer<typeof TransportAllMySmsPutSchema>

export const TransportAllMySmsJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    allMySmsApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the Allmysms service. Stored in encrypted format.' }),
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
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportAllMySms resource is a collection of transports that carry dispatched alerts to the external Allmysms service.',
    deprecated: false,
  })

export type TransportAllMySmsJsonldGetSchema = z.infer<typeof TransportAllMySmsJsonldGetSchema>

export const TransportAllMySmsJsonldPostSchema = z
  .object({
    allMySmsApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the Allmysms service. Stored in encrypted format.' }),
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportAllMySms resource is a collection of transports that carry dispatched alerts to the external Allmysms service.',
    deprecated: false,
  })

export type TransportAllMySmsJsonldPostSchema = z.infer<typeof TransportAllMySmsJsonldPostSchema>

export const TransportAllMySmsJsonldPutSchema = z
  .object({
    allMySmsApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the Allmysms service. Stored in encrypted format.' }),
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportAllMySms resource is a collection of transports that carry dispatched alerts to the external Allmysms service.',
    deprecated: false,
  })

export type TransportAllMySmsJsonldPutSchema = z.infer<typeof TransportAllMySmsJsonldPutSchema>

export const TransportAmazonSnsGetSchema = z
  .object({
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
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportAmazonSns resource is a collection of transports that carry dispatched alerts to the external Amazon SNS service.',
    deprecated: false,
  })

export type TransportAmazonSnsGetSchema = z.infer<typeof TransportAmazonSnsGetSchema>

export const TransportAmazonSnsPostSchema = z
  .object({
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportAmazonSns resource is a collection of transports that carry dispatched alerts to the external Amazon SNS service.',
    deprecated: false,
  })

export type TransportAmazonSnsPostSchema = z.infer<typeof TransportAmazonSnsPostSchema>

export const TransportAmazonSnsPutSchema = z
  .object({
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportAmazonSns resource is a collection of transports that carry dispatched alerts to the external Amazon SNS service.',
    deprecated: false,
  })

export type TransportAmazonSnsPutSchema = z.infer<typeof TransportAmazonSnsPutSchema>

export const TransportAmazonSnsJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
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
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportAmazonSns resource is a collection of transports that carry dispatched alerts to the external Amazon SNS service.',
    deprecated: false,
  })

export type TransportAmazonSnsJsonldGetSchema = z.infer<typeof TransportAmazonSnsJsonldGetSchema>

export const TransportAmazonSnsJsonldPostSchema = z
  .object({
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportAmazonSns resource is a collection of transports that carry dispatched alerts to the external Amazon SNS service.',
    deprecated: false,
  })

export type TransportAmazonSnsJsonldPostSchema = z.infer<typeof TransportAmazonSnsJsonldPostSchema>

export const TransportAmazonSnsJsonldPutSchema = z
  .object({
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportAmazonSns resource is a collection of transports that carry dispatched alerts to the external Amazon SNS service.',
    deprecated: false,
  })

export type TransportAmazonSnsJsonldPutSchema = z.infer<typeof TransportAmazonSnsJsonldPutSchema>

export const TransportBandwidthGetSchema = z
  .object({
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
      .meta({ description: 'The password for the Bandwidth service. Stored in encrypted format.' }),
    bandwidthUsername: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The username for the Bandwidth service.' }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportBandwidth resource is a collection of transports that carry dispatched alerts to the external Bandwidth service.',
    deprecated: false,
  })

export type TransportBandwidthGetSchema = z.infer<typeof TransportBandwidthGetSchema>

export const TransportBandwidthPostSchema = z
  .object({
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
      .meta({ description: 'The password for the Bandwidth service. Stored in encrypted format.' }),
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportBandwidth resource is a collection of transports that carry dispatched alerts to the external Bandwidth service.',
    deprecated: false,
  })

export type TransportBandwidthPostSchema = z.infer<typeof TransportBandwidthPostSchema>

export const TransportBandwidthPutSchema = z
  .object({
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
      .meta({ description: 'The password for the Bandwidth service. Stored in encrypted format.' }),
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportBandwidth resource is a collection of transports that carry dispatched alerts to the external Bandwidth service.',
    deprecated: false,
  })

export type TransportBandwidthPutSchema = z.infer<typeof TransportBandwidthPutSchema>

export const TransportBandwidthJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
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
      .meta({ description: 'The password for the Bandwidth service. Stored in encrypted format.' }),
    bandwidthUsername: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The username for the Bandwidth service.' }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportBandwidth resource is a collection of transports that carry dispatched alerts to the external Bandwidth service.',
    deprecated: false,
  })

export type TransportBandwidthJsonldGetSchema = z.infer<typeof TransportBandwidthJsonldGetSchema>

export const TransportBandwidthJsonldPostSchema = z
  .object({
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
      .meta({ description: 'The password for the Bandwidth service. Stored in encrypted format.' }),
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportBandwidth resource is a collection of transports that carry dispatched alerts to the external Bandwidth service.',
    deprecated: false,
  })

export type TransportBandwidthJsonldPostSchema = z.infer<typeof TransportBandwidthJsonldPostSchema>

export const TransportBandwidthJsonldPutSchema = z
  .object({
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
      .meta({ description: 'The password for the Bandwidth service. Stored in encrypted format.' }),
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportBandwidth resource is a collection of transports that carry dispatched alerts to the external Bandwidth service.',
    deprecated: false,
  })

export type TransportBandwidthJsonldPutSchema = z.infer<typeof TransportBandwidthJsonldPutSchema>

export const TransportChatworkGetSchema = z
  .object({
    chatworkApiToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API token for the Chatwork service. Stored in encrypted format.' }),
    chatworkRoomId: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The room ID for the Chatwork service.' }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportChatwork resource is a collection of transports that carry dispatched alerts to the external Chatwork service.',
    deprecated: false,
  })

export type TransportChatworkGetSchema = z.infer<typeof TransportChatworkGetSchema>

export const TransportChatworkPostSchema = z
  .object({
    chatworkApiToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API token for the Chatwork service. Stored in encrypted format.' }),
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportChatwork resource is a collection of transports that carry dispatched alerts to the external Chatwork service.',
    deprecated: false,
  })

export type TransportChatworkPostSchema = z.infer<typeof TransportChatworkPostSchema>

export const TransportChatworkPutSchema = z
  .object({
    chatworkApiToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API token for the Chatwork service. Stored in encrypted format.' }),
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportChatwork resource is a collection of transports that carry dispatched alerts to the external Chatwork service.',
    deprecated: false,
  })

export type TransportChatworkPutSchema = z.infer<typeof TransportChatworkPutSchema>

export const TransportChatworkJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    chatworkApiToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API token for the Chatwork service. Stored in encrypted format.' }),
    chatworkRoomId: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The room ID for the Chatwork service.' }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportChatwork resource is a collection of transports that carry dispatched alerts to the external Chatwork service.',
    deprecated: false,
  })

export type TransportChatworkJsonldGetSchema = z.infer<typeof TransportChatworkJsonldGetSchema>

export const TransportChatworkJsonldPostSchema = z
  .object({
    chatworkApiToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API token for the Chatwork service. Stored in encrypted format.' }),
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportChatwork resource is a collection of transports that carry dispatched alerts to the external Chatwork service.',
    deprecated: false,
  })

export type TransportChatworkJsonldPostSchema = z.infer<typeof TransportChatworkJsonldPostSchema>

export const TransportChatworkJsonldPutSchema = z
  .object({
    chatworkApiToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API token for the Chatwork service. Stored in encrypted format.' }),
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportChatwork resource is a collection of transports that carry dispatched alerts to the external Chatwork service.',
    deprecated: false,
  })

export type TransportChatworkJsonldPutSchema = z.infer<typeof TransportChatworkJsonldPutSchema>

export const TransportClickSendGetSchema = z
  .object({
    clickSendApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the ClickSend service. Stored in encrypted format.' }),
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
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportClickSend resource is a collection of transports that carry dispatched alerts to the external ClickSend service.',
    deprecated: false,
  })

export type TransportClickSendGetSchema = z.infer<typeof TransportClickSendGetSchema>

export const TransportClickSendPostSchema = z
  .object({
    clickSendApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the ClickSend service. Stored in encrypted format.' }),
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportClickSend resource is a collection of transports that carry dispatched alerts to the external ClickSend service.',
    deprecated: false,
  })

export type TransportClickSendPostSchema = z.infer<typeof TransportClickSendPostSchema>

export const TransportClickSendPutSchema = z
  .object({
    clickSendApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the ClickSend service. Stored in encrypted format.' }),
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportClickSend resource is a collection of transports that carry dispatched alerts to the external ClickSend service.',
    deprecated: false,
  })

export type TransportClickSendPutSchema = z.infer<typeof TransportClickSendPutSchema>

export const TransportClickSendJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    clickSendApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the ClickSend service. Stored in encrypted format.' }),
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
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportClickSend resource is a collection of transports that carry dispatched alerts to the external ClickSend service.',
    deprecated: false,
  })

export type TransportClickSendJsonldGetSchema = z.infer<typeof TransportClickSendJsonldGetSchema>

export const TransportClickSendJsonldPostSchema = z
  .object({
    clickSendApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the ClickSend service. Stored in encrypted format.' }),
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportClickSend resource is a collection of transports that carry dispatched alerts to the external ClickSend service.',
    deprecated: false,
  })

export type TransportClickSendJsonldPostSchema = z.infer<typeof TransportClickSendJsonldPostSchema>

export const TransportClickSendJsonldPutSchema = z
  .object({
    clickSendApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the ClickSend service. Stored in encrypted format.' }),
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportClickSend resource is a collection of transports that carry dispatched alerts to the external ClickSend service.',
    deprecated: false,
  })

export type TransportClickSendJsonldPutSchema = z.infer<typeof TransportClickSendJsonldPutSchema>

export const TransportClickatellGetSchema = z
  .object({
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
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportClickatell resource is a collection of transports that carry dispatched alerts to the external Clickatell service.',
    deprecated: false,
  })

export type TransportClickatellGetSchema = z.infer<typeof TransportClickatellGetSchema>

export const TransportClickatellPostSchema = z
  .object({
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportClickatell resource is a collection of transports that carry dispatched alerts to the external Clickatell service.',
    deprecated: false,
  })

export type TransportClickatellPostSchema = z.infer<typeof TransportClickatellPostSchema>

export const TransportClickatellPutSchema = z
  .object({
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportClickatell resource is a collection of transports that carry dispatched alerts to the external Clickatell service.',
    deprecated: false,
  })

export type TransportClickatellPutSchema = z.infer<typeof TransportClickatellPutSchema>

export const TransportClickatellJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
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
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportClickatell resource is a collection of transports that carry dispatched alerts to the external Clickatell service.',
    deprecated: false,
  })

export type TransportClickatellJsonldGetSchema = z.infer<typeof TransportClickatellJsonldGetSchema>

export const TransportClickatellJsonldPostSchema = z
  .object({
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportClickatell resource is a collection of transports that carry dispatched alerts to the external Clickatell service.',
    deprecated: false,
  })

export type TransportClickatellJsonldPostSchema = z.infer<
  typeof TransportClickatellJsonldPostSchema
>

export const TransportClickatellJsonldPutSchema = z
  .object({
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportClickatell resource is a collection of transports that carry dispatched alerts to the external Clickatell service.',
    deprecated: false,
  })

export type TransportClickatellJsonldPutSchema = z.infer<typeof TransportClickatellJsonldPutSchema>

export const TransportContactEveryoneGetSchema = z
  .object({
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
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportContactEveryone resource is a collection of transports that carry dispatched alerts to the external Contact Everyone service.',
    deprecated: false,
  })

export type TransportContactEveryoneGetSchema = z.infer<typeof TransportContactEveryoneGetSchema>

export const TransportContactEveryonePostSchema = z
  .object({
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportContactEveryone resource is a collection of transports that carry dispatched alerts to the external Contact Everyone service.',
    deprecated: false,
  })

export type TransportContactEveryonePostSchema = z.infer<typeof TransportContactEveryonePostSchema>

export const TransportContactEveryonePutSchema = z
  .object({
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportContactEveryone resource is a collection of transports that carry dispatched alerts to the external Contact Everyone service.',
    deprecated: false,
  })

export type TransportContactEveryonePutSchema = z.infer<typeof TransportContactEveryonePutSchema>

export const TransportContactEveryoneJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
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
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportContactEveryone resource is a collection of transports that carry dispatched alerts to the external Contact Everyone service.',
    deprecated: false,
  })

export type TransportContactEveryoneJsonldGetSchema = z.infer<
  typeof TransportContactEveryoneJsonldGetSchema
>

export const TransportContactEveryoneJsonldPostSchema = z
  .object({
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportContactEveryone resource is a collection of transports that carry dispatched alerts to the external Contact Everyone service.',
    deprecated: false,
  })

export type TransportContactEveryoneJsonldPostSchema = z.infer<
  typeof TransportContactEveryoneJsonldPostSchema
>

export const TransportContactEveryoneJsonldPutSchema = z
  .object({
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
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportContactEveryone resource is a collection of transports that carry dispatched alerts to the external Contact Everyone service.',
    deprecated: false,
  })

export type TransportContactEveryoneJsonldPutSchema = z.infer<
  typeof TransportContactEveryoneJsonldPutSchema
>

export const TransportDiscordGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportDiscord resource is a collection of transports that carry dispatched alerts to the external Discord service.',
    deprecated: false,
  })

export type TransportDiscordGetSchema = z.infer<typeof TransportDiscordGetSchema>

export const TransportDiscordPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportDiscord resource is a collection of transports that carry dispatched alerts to the external Discord service.',
    deprecated: false,
  })

export type TransportDiscordPostSchema = z.infer<typeof TransportDiscordPostSchema>

export const TransportDiscordPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportDiscord resource is a collection of transports that carry dispatched alerts to the external Discord service.',
    deprecated: false,
  })

export type TransportDiscordPutSchema = z.infer<typeof TransportDiscordPutSchema>

export const TransportDiscordJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportDiscord resource is a collection of transports that carry dispatched alerts to the external Discord service.',
    deprecated: false,
  })

export type TransportDiscordJsonldGetSchema = z.infer<typeof TransportDiscordJsonldGetSchema>

export const TransportDiscordJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportDiscord resource is a collection of transports that carry dispatched alerts to the external Discord service.',
    deprecated: false,
  })

export type TransportDiscordJsonldPostSchema = z.infer<typeof TransportDiscordJsonldPostSchema>

export const TransportDiscordJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportDiscord resource is a collection of transports that carry dispatched alerts to the external Discord service.',
    deprecated: false,
  })

export type TransportDiscordJsonldPutSchema = z.infer<typeof TransportDiscordJsonldPutSchema>

export const TransportEmailGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportEmail resource is a collection of transports that carry dispatched alerts to external SMTP email services.',
    deprecated: false,
  })

export type TransportEmailGetSchema = z.infer<typeof TransportEmailGetSchema>

export const TransportEmailPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportEmail resource is a collection of transports that carry dispatched alerts to external SMTP email services.',
    deprecated: false,
  })

export type TransportEmailPostSchema = z.infer<typeof TransportEmailPostSchema>

export const TransportEmailPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportEmail resource is a collection of transports that carry dispatched alerts to external SMTP email services.',
    deprecated: false,
  })

export type TransportEmailPutSchema = z.infer<typeof TransportEmailPutSchema>

export const TransportEmailJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportEmail resource is a collection of transports that carry dispatched alerts to external SMTP email services.',
    deprecated: false,
  })

export type TransportEmailJsonldGetSchema = z.infer<typeof TransportEmailJsonldGetSchema>

export const TransportEmailJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportEmail resource is a collection of transports that carry dispatched alerts to external SMTP email services.',
    deprecated: false,
  })

export type TransportEmailJsonldPostSchema = z.infer<typeof TransportEmailJsonldPostSchema>

export const TransportEmailJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportEmail resource is a collection of transports that carry dispatched alerts to external SMTP email services.',
    deprecated: false,
  })

export type TransportEmailJsonldPutSchema = z.infer<typeof TransportEmailJsonldPutSchema>

export const TransportEngagespotGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    engagespotApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the EngageSpot service. Stored in encrypted format.' }),
    engagespotCampaignName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The campaign name for the EngageSpot service.' }),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportEngagespot resource is a collection of transports that carry dispatched alerts to the external EngageSpot service.',
    deprecated: false,
  })

export type TransportEngagespotGetSchema = z.infer<typeof TransportEngagespotGetSchema>

export const TransportEngagespotPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    engagespotApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the EngageSpot service. Stored in encrypted format.' }),
    engagespotCampaignName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The campaign name for the EngageSpot service.' }),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportEngagespot resource is a collection of transports that carry dispatched alerts to the external EngageSpot service.',
    deprecated: false,
  })

export type TransportEngagespotPostSchema = z.infer<typeof TransportEngagespotPostSchema>

export const TransportEngagespotPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    engagespotApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the EngageSpot service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportEngagespot resource is a collection of transports that carry dispatched alerts to the external EngageSpot service.',
    deprecated: false,
  })

export type TransportEngagespotPutSchema = z.infer<typeof TransportEngagespotPutSchema>

export const TransportEngagespotJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    engagespotApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the EngageSpot service. Stored in encrypted format.' }),
    engagespotCampaignName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The campaign name for the EngageSpot service.' }),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportEngagespot resource is a collection of transports that carry dispatched alerts to the external EngageSpot service.',
    deprecated: false,
  })

export type TransportEngagespotJsonldGetSchema = z.infer<typeof TransportEngagespotJsonldGetSchema>

export const TransportEngagespotJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    engagespotApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the EngageSpot service. Stored in encrypted format.' }),
    engagespotCampaignName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The campaign name for the EngageSpot service.' }),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportEngagespot resource is a collection of transports that carry dispatched alerts to the external EngageSpot service.',
    deprecated: false,
  })

export type TransportEngagespotJsonldPostSchema = z.infer<
  typeof TransportEngagespotJsonldPostSchema
>

export const TransportEngagespotJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    engagespotApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the EngageSpot service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportEngagespot resource is a collection of transports that carry dispatched alerts to the external EngageSpot service.',
    deprecated: false,
  })

export type TransportEngagespotJsonldPutSchema = z.infer<typeof TransportEngagespotJsonldPutSchema>

export const TransportEsendexGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportEsendex resource is a collection of transports that carry dispatched alerts to the external Esendex service.',
    deprecated: false,
  })

export type TransportEsendexGetSchema = z.infer<typeof TransportEsendexGetSchema>

export const TransportEsendexPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportEsendex resource is a collection of transports that carry dispatched alerts to the external Esendex service.',
    deprecated: false,
  })

export type TransportEsendexPostSchema = z.infer<typeof TransportEsendexPostSchema>

export const TransportEsendexPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportEsendex resource is a collection of transports that carry dispatched alerts to the external Esendex service.',
    deprecated: false,
  })

export type TransportEsendexPutSchema = z.infer<typeof TransportEsendexPutSchema>

export const TransportEsendexJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportEsendex resource is a collection of transports that carry dispatched alerts to the external Esendex service.',
    deprecated: false,
  })

export type TransportEsendexJsonldGetSchema = z.infer<typeof TransportEsendexJsonldGetSchema>

export const TransportEsendexJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportEsendex resource is a collection of transports that carry dispatched alerts to the external Esendex service.',
    deprecated: false,
  })

export type TransportEsendexJsonldPostSchema = z.infer<typeof TransportEsendexJsonldPostSchema>

export const TransportEsendexJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportEsendex resource is a collection of transports that carry dispatched alerts to the external Esendex service.',
    deprecated: false,
  })

export type TransportEsendexJsonldPutSchema = z.infer<typeof TransportEsendexJsonldPutSchema>

export const TransportExpoGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    expoToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The token for the Expo service. Stored in encrypted format.' }),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportExpo resource is a collection of transports that carry dispatched alerts to the external Expo service.',
    deprecated: false,
  })

export type TransportExpoGetSchema = z.infer<typeof TransportExpoGetSchema>

export const TransportExpoPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    expoToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The token for the Expo service. Stored in encrypted format.' }),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportExpo resource is a collection of transports that carry dispatched alerts to the external Expo service.',
    deprecated: false,
  })

export type TransportExpoPostSchema = z.infer<typeof TransportExpoPostSchema>

export const TransportExpoPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportExpo resource is a collection of transports that carry dispatched alerts to the external Expo service.',
    deprecated: false,
  })

export type TransportExpoPutSchema = z.infer<typeof TransportExpoPutSchema>

export const TransportExpoJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    expoToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The token for the Expo service. Stored in encrypted format.' }),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportExpo resource is a collection of transports that carry dispatched alerts to the external Expo service.',
    deprecated: false,
  })

export type TransportExpoJsonldGetSchema = z.infer<typeof TransportExpoJsonldGetSchema>

export const TransportExpoJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    expoToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The token for the Expo service. Stored in encrypted format.' }),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportExpo resource is a collection of transports that carry dispatched alerts to the external Expo service.',
    deprecated: false,
  })

export type TransportExpoJsonldPostSchema = z.infer<typeof TransportExpoJsonldPostSchema>

export const TransportExpoJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportExpo resource is a collection of transports that carry dispatched alerts to the external Expo service.',
    deprecated: false,
  })

export type TransportExpoJsonldPutSchema = z.infer<typeof TransportExpoJsonldPutSchema>

export const TransportFirebaseGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    firebasePassword: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The password for the Firebase service. Stored in encrypted format.' }),
    firebaseUsername: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The username for the Firebase service.' }),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportFirebase resource is a collection of transports that carry dispatched alerts to the external Firebase service.',
    deprecated: false,
  })

export type TransportFirebaseGetSchema = z.infer<typeof TransportFirebaseGetSchema>

export const TransportFirebasePostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    firebasePassword: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The password for the Firebase service. Stored in encrypted format.' }),
    firebaseUsername: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The username for the Firebase service.' }),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportFirebase resource is a collection of transports that carry dispatched alerts to the external Firebase service.',
    deprecated: false,
  })

export type TransportFirebasePostSchema = z.infer<typeof TransportFirebasePostSchema>

export const TransportFirebasePutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    firebasePassword: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The password for the Firebase service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportFirebase resource is a collection of transports that carry dispatched alerts to the external Firebase service.',
    deprecated: false,
  })

export type TransportFirebasePutSchema = z.infer<typeof TransportFirebasePutSchema>

export const TransportFirebaseJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    firebasePassword: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The password for the Firebase service. Stored in encrypted format.' }),
    firebaseUsername: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The username for the Firebase service.' }),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportFirebase resource is a collection of transports that carry dispatched alerts to the external Firebase service.',
    deprecated: false,
  })

export type TransportFirebaseJsonldGetSchema = z.infer<typeof TransportFirebaseJsonldGetSchema>

export const TransportFirebaseJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    firebasePassword: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The password for the Firebase service. Stored in encrypted format.' }),
    firebaseUsername: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The username for the Firebase service.' }),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportFirebase resource is a collection of transports that carry dispatched alerts to the external Firebase service.',
    deprecated: false,
  })

export type TransportFirebaseJsonldPostSchema = z.infer<typeof TransportFirebaseJsonldPostSchema>

export const TransportFirebaseJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    firebasePassword: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The password for the Firebase service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportFirebase resource is a collection of transports that carry dispatched alerts to the external Firebase service.',
    deprecated: false,
  })

export type TransportFirebaseJsonldPutSchema = z.infer<typeof TransportFirebaseJsonldPutSchema>

export const TransportFortySixElksGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportFortySixElks resource is a collection of transports that carry dispatched alerts to the external 46elks service.',
    deprecated: false,
  })

export type TransportFortySixElksGetSchema = z.infer<typeof TransportFortySixElksGetSchema>

export const TransportFortySixElksPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportFortySixElks resource is a collection of transports that carry dispatched alerts to the external 46elks service.',
    deprecated: false,
  })

export type TransportFortySixElksPostSchema = z.infer<typeof TransportFortySixElksPostSchema>

export const TransportFortySixElksPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportFortySixElks resource is a collection of transports that carry dispatched alerts to the external 46elks service.',
    deprecated: false,
  })

export type TransportFortySixElksPutSchema = z.infer<typeof TransportFortySixElksPutSchema>

export const TransportFortySixElksJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportFortySixElks resource is a collection of transports that carry dispatched alerts to the external 46elks service.',
    deprecated: false,
  })

export type TransportFortySixElksJsonldGetSchema = z.infer<
  typeof TransportFortySixElksJsonldGetSchema
>

export const TransportFortySixElksJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportFortySixElks resource is a collection of transports that carry dispatched alerts to the external 46elks service.',
    deprecated: false,
  })

export type TransportFortySixElksJsonldPostSchema = z.infer<
  typeof TransportFortySixElksJsonldPostSchema
>

export const TransportFortySixElksJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportFortySixElks resource is a collection of transports that carry dispatched alerts to the external 46elks service.',
    deprecated: false,
  })

export type TransportFortySixElksJsonldPutSchema = z.infer<
  typeof TransportFortySixElksJsonldPutSchema
>

export const TransportFreeMobileGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportFreeMobile resource is a collection of transports that carry dispatched alerts to the external Free Mobile service.',
    deprecated: false,
  })

export type TransportFreeMobileGetSchema = z.infer<typeof TransportFreeMobileGetSchema>

export const TransportFreeMobilePostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportFreeMobile resource is a collection of transports that carry dispatched alerts to the external Free Mobile service.',
    deprecated: false,
  })

export type TransportFreeMobilePostSchema = z.infer<typeof TransportFreeMobilePostSchema>

export const TransportFreeMobilePutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportFreeMobile resource is a collection of transports that carry dispatched alerts to the external Free Mobile service.',
    deprecated: false,
  })

export type TransportFreeMobilePutSchema = z.infer<typeof TransportFreeMobilePutSchema>

export const TransportFreeMobileJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportFreeMobile resource is a collection of transports that carry dispatched alerts to the external Free Mobile service.',
    deprecated: false,
  })

export type TransportFreeMobileJsonldGetSchema = z.infer<typeof TransportFreeMobileJsonldGetSchema>

export const TransportFreeMobileJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportFreeMobile resource is a collection of transports that carry dispatched alerts to the external Free Mobile service.',
    deprecated: false,
  })

export type TransportFreeMobileJsonldPostSchema = z.infer<
  typeof TransportFreeMobileJsonldPostSchema
>

export const TransportFreeMobileJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportFreeMobile resource is a collection of transports that carry dispatched alerts to the external Free Mobile service.',
    deprecated: false,
  })

export type TransportFreeMobileJsonldPutSchema = z.infer<typeof TransportFreeMobileJsonldPutSchema>

export const TransportFreshdeskGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    freshdeskApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the Freshdesk service. Stored in encrypted format.' }),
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
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportFreshdesk resource is a collection of transports that carry dispatched alerts to the external Freshdesk service.',
    deprecated: false,
  })

export type TransportFreshdeskGetSchema = z.infer<typeof TransportFreshdeskGetSchema>

export const TransportFreshdeskPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    freshdeskApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the Freshdesk service. Stored in encrypted format.' }),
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportFreshdesk resource is a collection of transports that carry dispatched alerts to the external Freshdesk service.',
    deprecated: false,
  })

export type TransportFreshdeskPostSchema = z.infer<typeof TransportFreshdeskPostSchema>

export const TransportFreshdeskPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    freshdeskApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the Freshdesk service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportFreshdesk resource is a collection of transports that carry dispatched alerts to the external Freshdesk service.',
    deprecated: false,
  })

export type TransportFreshdeskPutSchema = z.infer<typeof TransportFreshdeskPutSchema>

export const TransportFreshdeskJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    freshdeskApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the Freshdesk service. Stored in encrypted format.' }),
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
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportFreshdesk resource is a collection of transports that carry dispatched alerts to the external Freshdesk service.',
    deprecated: false,
  })

export type TransportFreshdeskJsonldGetSchema = z.infer<typeof TransportFreshdeskJsonldGetSchema>

export const TransportFreshdeskJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    freshdeskApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the Freshdesk service. Stored in encrypted format.' }),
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportFreshdesk resource is a collection of transports that carry dispatched alerts to the external Freshdesk service.',
    deprecated: false,
  })

export type TransportFreshdeskJsonldPostSchema = z.infer<typeof TransportFreshdeskJsonldPostSchema>

export const TransportFreshdeskJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    freshdeskApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the Freshdesk service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportFreshdesk resource is a collection of transports that carry dispatched alerts to the external Freshdesk service.',
    deprecated: false,
  })

export type TransportFreshdeskJsonldPutSchema = z.infer<typeof TransportFreshdeskJsonldPutSchema>

export const TransportGatewayApiGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The token for the Gateway API service. Stored in encrypted format.' }),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportGatewayApi resource is a collection of transports that carry dispatched alerts to the external GatewayAPI service.',
    deprecated: false,
  })

export type TransportGatewayApiGetSchema = z.infer<typeof TransportGatewayApiGetSchema>

export const TransportGatewayApiPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The token for the Gateway API service. Stored in encrypted format.' }),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportGatewayApi resource is a collection of transports that carry dispatched alerts to the external GatewayAPI service.',
    deprecated: false,
  })

export type TransportGatewayApiPostSchema = z.infer<typeof TransportGatewayApiPostSchema>

export const TransportGatewayApiPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The token for the Gateway API service. Stored in encrypted format.' }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportGatewayApi resource is a collection of transports that carry dispatched alerts to the external GatewayAPI service.',
    deprecated: false,
  })

export type TransportGatewayApiPutSchema = z.infer<typeof TransportGatewayApiPutSchema>

export const TransportGatewayApiJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The token for the Gateway API service. Stored in encrypted format.' }),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportGatewayApi resource is a collection of transports that carry dispatched alerts to the external GatewayAPI service.',
    deprecated: false,
  })

export type TransportGatewayApiJsonldGetSchema = z.infer<typeof TransportGatewayApiJsonldGetSchema>

export const TransportGatewayApiJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The token for the Gateway API service. Stored in encrypted format.' }),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportGatewayApi resource is a collection of transports that carry dispatched alerts to the external GatewayAPI service.',
    deprecated: false,
  })

export type TransportGatewayApiJsonldPostSchema = z.infer<
  typeof TransportGatewayApiJsonldPostSchema
>

export const TransportGatewayApiJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The token for the Gateway API service. Stored in encrypted format.' }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportGatewayApi resource is a collection of transports that carry dispatched alerts to the external GatewayAPI service.',
    deprecated: false,
  })

export type TransportGatewayApiJsonldPutSchema = z.infer<typeof TransportGatewayApiJsonldPutSchema>

export const TransportGitterGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportGitter resource is a collection of transports that carry dispatched alerts to the external Gitter service.',
    deprecated: false,
  })

export type TransportGitterGetSchema = z.infer<typeof TransportGitterGetSchema>

export const TransportGitterPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportGitter resource is a collection of transports that carry dispatched alerts to the external Gitter service.',
    deprecated: false,
  })

export type TransportGitterPostSchema = z.infer<typeof TransportGitterPostSchema>

export const TransportGitterPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportGitter resource is a collection of transports that carry dispatched alerts to the external Gitter service.',
    deprecated: false,
  })

export type TransportGitterPutSchema = z.infer<typeof TransportGitterPutSchema>

export const TransportGitterJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportGitter resource is a collection of transports that carry dispatched alerts to the external Gitter service.',
    deprecated: false,
  })

export type TransportGitterJsonldGetSchema = z.infer<typeof TransportGitterJsonldGetSchema>

export const TransportGitterJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportGitter resource is a collection of transports that carry dispatched alerts to the external Gitter service.',
    deprecated: false,
  })

export type TransportGitterJsonldPostSchema = z.infer<typeof TransportGitterJsonldPostSchema>

export const TransportGitterJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportGitter resource is a collection of transports that carry dispatched alerts to the external Gitter service.',
    deprecated: false,
  })

export type TransportGitterJsonldPutSchema = z.infer<typeof TransportGitterJsonldPutSchema>

export const TransportGoogleChatGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
        description: 'The access token for the Google Chat service. Stored in encrypted format.',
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
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportGoogleChat resource is a collection of transports that carry dispatched alerts to the external Google Chat service.',
    deprecated: false,
  })

export type TransportGoogleChatGetSchema = z.infer<typeof TransportGoogleChatGetSchema>

export const TransportGoogleChatPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
        description: 'The access token for the Google Chat service. Stored in encrypted format.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportGoogleChat resource is a collection of transports that carry dispatched alerts to the external Google Chat service.',
    deprecated: false,
  })

export type TransportGoogleChatPostSchema = z.infer<typeof TransportGoogleChatPostSchema>

export const TransportGoogleChatPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
        description: 'The access token for the Google Chat service. Stored in encrypted format.',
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
  })
  .meta({
    description:
      'The TransportGoogleChat resource is a collection of transports that carry dispatched alerts to the external Google Chat service.',
    deprecated: false,
  })

export type TransportGoogleChatPutSchema = z.infer<typeof TransportGoogleChatPutSchema>

export const TransportGoogleChatJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
        description: 'The access token for the Google Chat service. Stored in encrypted format.',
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
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportGoogleChat resource is a collection of transports that carry dispatched alerts to the external Google Chat service.',
    deprecated: false,
  })

export type TransportGoogleChatJsonldGetSchema = z.infer<typeof TransportGoogleChatJsonldGetSchema>

export const TransportGoogleChatJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
        description: 'The access token for the Google Chat service. Stored in encrypted format.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportGoogleChat resource is a collection of transports that carry dispatched alerts to the external Google Chat service.',
    deprecated: false,
  })

export type TransportGoogleChatJsonldPostSchema = z.infer<
  typeof TransportGoogleChatJsonldPostSchema
>

export const TransportGoogleChatJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
        description: 'The access token for the Google Chat service. Stored in encrypted format.',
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
  })
  .meta({
    description:
      'The TransportGoogleChat resource is a collection of transports that carry dispatched alerts to the external Google Chat service.',
    deprecated: false,
  })

export type TransportGoogleChatJsonldPutSchema = z.infer<typeof TransportGoogleChatJsonldPutSchema>

export const TransportGotifyGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The app token for the Gotify service. Stored in encrypted format.' }),
    gotifyPriority: z
      .string()
      .nullable()
      .meta({ description: 'The priority for the Gotify service.' })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportGotify resource is a collection of transports that carry dispatched alerts to the external Gotify service.',
    deprecated: false,
  })

export type TransportGotifyGetSchema = z.infer<typeof TransportGotifyGetSchema>

export const TransportGotifyPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The app token for the Gotify service. Stored in encrypted format.' }),
    gotifyPriority: z
      .string()
      .nullable()
      .meta({ description: 'The priority for the Gotify service.' })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportGotify resource is a collection of transports that carry dispatched alerts to the external Gotify service.',
    deprecated: false,
  })

export type TransportGotifyPostSchema = z.infer<typeof TransportGotifyPostSchema>

export const TransportGotifyPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The app token for the Gotify service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportGotify resource is a collection of transports that carry dispatched alerts to the external Gotify service.',
    deprecated: false,
  })

export type TransportGotifyPutSchema = z.infer<typeof TransportGotifyPutSchema>

export const TransportGotifyJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The app token for the Gotify service. Stored in encrypted format.' }),
    gotifyPriority: z
      .string()
      .nullable()
      .meta({ description: 'The priority for the Gotify service.' })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportGotify resource is a collection of transports that carry dispatched alerts to the external Gotify service.',
    deprecated: false,
  })

export type TransportGotifyJsonldGetSchema = z.infer<typeof TransportGotifyJsonldGetSchema>

export const TransportGotifyJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The app token for the Gotify service. Stored in encrypted format.' }),
    gotifyPriority: z
      .string()
      .nullable()
      .meta({ description: 'The priority for the Gotify service.' })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportGotify resource is a collection of transports that carry dispatched alerts to the external Gotify service.',
    deprecated: false,
  })

export type TransportGotifyJsonldPostSchema = z.infer<typeof TransportGotifyJsonldPostSchema>

export const TransportGotifyJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The app token for the Gotify service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportGotify resource is a collection of transports that carry dispatched alerts to the external Gotify service.',
    deprecated: false,
  })

export type TransportGotifyJsonldPutSchema = z.infer<typeof TransportGotifyJsonldPutSchema>

export const TransportHelpScoutGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportHelpScout resource is a collection of transports that carry dispatched alerts to the external HelpScout service.',
    deprecated: false,
  })

export type TransportHelpScoutGetSchema = z.infer<typeof TransportHelpScoutGetSchema>

export const TransportHelpScoutPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportHelpScout resource is a collection of transports that carry dispatched alerts to the external HelpScout service.',
    deprecated: false,
  })

export type TransportHelpScoutPostSchema = z.infer<typeof TransportHelpScoutPostSchema>

export const TransportHelpScoutPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportHelpScout resource is a collection of transports that carry dispatched alerts to the external HelpScout service.',
    deprecated: false,
  })

export type TransportHelpScoutPutSchema = z.infer<typeof TransportHelpScoutPutSchema>

export const TransportHelpScoutJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportHelpScout resource is a collection of transports that carry dispatched alerts to the external HelpScout service.',
    deprecated: false,
  })

export type TransportHelpScoutJsonldGetSchema = z.infer<typeof TransportHelpScoutJsonldGetSchema>

export const TransportHelpScoutJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportHelpScout resource is a collection of transports that carry dispatched alerts to the external HelpScout service.',
    deprecated: false,
  })

export type TransportHelpScoutJsonldPostSchema = z.infer<typeof TransportHelpScoutJsonldPostSchema>

export const TransportHelpScoutJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportHelpScout resource is a collection of transports that carry dispatched alerts to the external HelpScout service.',
    deprecated: false,
  })

export type TransportHelpScoutJsonldPutSchema = z.infer<typeof TransportHelpScoutJsonldPutSchema>

export const TransportInfobipGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    infobipAuthToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The auth token for the Infobip service. Stored in encrypted format.' }),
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportInfobip resource is a collection of transports that carry dispatched alerts to the external Infobip service.',
    deprecated: false,
  })

export type TransportInfobipGetSchema = z.infer<typeof TransportInfobipGetSchema>

export const TransportInfobipPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    infobipAuthToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The auth token for the Infobip service. Stored in encrypted format.' }),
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportInfobip resource is a collection of transports that carry dispatched alerts to the external Infobip service.',
    deprecated: false,
  })

export type TransportInfobipPostSchema = z.infer<typeof TransportInfobipPostSchema>

export const TransportInfobipPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    infobipAuthToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The auth token for the Infobip service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportInfobip resource is a collection of transports that carry dispatched alerts to the external Infobip service.',
    deprecated: false,
  })

export type TransportInfobipPutSchema = z.infer<typeof TransportInfobipPutSchema>

export const TransportInfobipJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    infobipAuthToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The auth token for the Infobip service. Stored in encrypted format.' }),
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportInfobip resource is a collection of transports that carry dispatched alerts to the external Infobip service.',
    deprecated: false,
  })

export type TransportInfobipJsonldGetSchema = z.infer<typeof TransportInfobipJsonldGetSchema>

export const TransportInfobipJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    infobipAuthToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The auth token for the Infobip service. Stored in encrypted format.' }),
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportInfobip resource is a collection of transports that carry dispatched alerts to the external Infobip service.',
    deprecated: false,
  })

export type TransportInfobipJsonldPostSchema = z.infer<typeof TransportInfobipJsonldPostSchema>

export const TransportInfobipJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    infobipAuthToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The auth token for the Infobip service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportInfobip resource is a collection of transports that carry dispatched alerts to the external Infobip service.',
    deprecated: false,
  })

export type TransportInfobipJsonldPutSchema = z.infer<typeof TransportInfobipJsonldPutSchema>

export const TransportIqsmsGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportIqsms resource is a collection of transports that carry dispatched alerts to the external Iqsms service.',
    deprecated: false,
  })

export type TransportIqsmsGetSchema = z.infer<typeof TransportIqsmsGetSchema>

export const TransportIqsmsPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportIqsms resource is a collection of transports that carry dispatched alerts to the external Iqsms service.',
    deprecated: false,
  })

export type TransportIqsmsPostSchema = z.infer<typeof TransportIqsmsPostSchema>

export const TransportIqsmsPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportIqsms resource is a collection of transports that carry dispatched alerts to the external Iqsms service.',
    deprecated: false,
  })

export type TransportIqsmsPutSchema = z.infer<typeof TransportIqsmsPutSchema>

export const TransportIqsmsJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportIqsms resource is a collection of transports that carry dispatched alerts to the external Iqsms service.',
    deprecated: false,
  })

export type TransportIqsmsJsonldGetSchema = z.infer<typeof TransportIqsmsJsonldGetSchema>

export const TransportIqsmsJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportIqsms resource is a collection of transports that carry dispatched alerts to the external Iqsms service.',
    deprecated: false,
  })

export type TransportIqsmsJsonldPostSchema = z.infer<typeof TransportIqsmsJsonldPostSchema>

export const TransportIqsmsJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportIqsms resource is a collection of transports that carry dispatched alerts to the external Iqsms service.',
    deprecated: false,
  })

export type TransportIqsmsJsonldPutSchema = z.infer<typeof TransportIqsmsJsonldPutSchema>

export const TransportKazInfoTehGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportKazInfoTeh resource is a collection of transports that carry dispatched alerts to the external KazInfoTeh service.',
    deprecated: false,
  })

export type TransportKazInfoTehGetSchema = z.infer<typeof TransportKazInfoTehGetSchema>

export const TransportKazInfoTehPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportKazInfoTeh resource is a collection of transports that carry dispatched alerts to the external KazInfoTeh service.',
    deprecated: false,
  })

export type TransportKazInfoTehPostSchema = z.infer<typeof TransportKazInfoTehPostSchema>

export const TransportKazInfoTehPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportKazInfoTeh resource is a collection of transports that carry dispatched alerts to the external KazInfoTeh service.',
    deprecated: false,
  })

export type TransportKazInfoTehPutSchema = z.infer<typeof TransportKazInfoTehPutSchema>

export const TransportKazInfoTehJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportKazInfoTeh resource is a collection of transports that carry dispatched alerts to the external KazInfoTeh service.',
    deprecated: false,
  })

export type TransportKazInfoTehJsonldGetSchema = z.infer<typeof TransportKazInfoTehJsonldGetSchema>

export const TransportKazInfoTehJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportKazInfoTeh resource is a collection of transports that carry dispatched alerts to the external KazInfoTeh service.',
    deprecated: false,
  })

export type TransportKazInfoTehJsonldPostSchema = z.infer<
  typeof TransportKazInfoTehJsonldPostSchema
>

export const TransportKazInfoTehJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportKazInfoTeh resource is a collection of transports that carry dispatched alerts to the external KazInfoTeh service.',
    deprecated: false,
  })

export type TransportKazInfoTehJsonldPutSchema = z.infer<typeof TransportKazInfoTehJsonldPutSchema>

export const TransportLightSmsGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportLightSms resource is a collection of transports that carry dispatched alerts to the external LightSMS service.',
    deprecated: false,
  })

export type TransportLightSmsGetSchema = z.infer<typeof TransportLightSmsGetSchema>

export const TransportLightSmsPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportLightSms resource is a collection of transports that carry dispatched alerts to the external LightSMS service.',
    deprecated: false,
  })

export type TransportLightSmsPostSchema = z.infer<typeof TransportLightSmsPostSchema>

export const TransportLightSmsPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportLightSms resource is a collection of transports that carry dispatched alerts to the external LightSMS service.',
    deprecated: false,
  })

export type TransportLightSmsPutSchema = z.infer<typeof TransportLightSmsPutSchema>

export const TransportLightSmsJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportLightSms resource is a collection of transports that carry dispatched alerts to the external LightSMS service.',
    deprecated: false,
  })

export type TransportLightSmsJsonldGetSchema = z.infer<typeof TransportLightSmsJsonldGetSchema>

export const TransportLightSmsJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportLightSms resource is a collection of transports that carry dispatched alerts to the external LightSMS service.',
    deprecated: false,
  })

export type TransportLightSmsJsonldPostSchema = z.infer<typeof TransportLightSmsJsonldPostSchema>

export const TransportLightSmsJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportLightSms resource is a collection of transports that carry dispatched alerts to the external LightSMS service.',
    deprecated: false,
  })

export type TransportLightSmsJsonldPutSchema = z.infer<typeof TransportLightSmsJsonldPutSchema>

export const TransportLineNotifyGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    lineNotifyAccessToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({
        description: 'The access token for the LINE Notify service. Stored in encrypted format.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportLineNotify resource is a collection of transports that carry dispatched alerts to the external LINE Notify service.',
    deprecated: false,
  })

export type TransportLineNotifyGetSchema = z.infer<typeof TransportLineNotifyGetSchema>

export const TransportLineNotifyPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    lineNotifyAccessToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({
        description: 'The access token for the LINE Notify service. Stored in encrypted format.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportLineNotify resource is a collection of transports that carry dispatched alerts to the external LINE Notify service.',
    deprecated: false,
  })

export type TransportLineNotifyPostSchema = z.infer<typeof TransportLineNotifyPostSchema>

export const TransportLineNotifyPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    lineNotifyAccessToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({
        description: 'The access token for the LINE Notify service. Stored in encrypted format.',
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
  })
  .meta({
    description:
      'The TransportLineNotify resource is a collection of transports that carry dispatched alerts to the external LINE Notify service.',
    deprecated: false,
  })

export type TransportLineNotifyPutSchema = z.infer<typeof TransportLineNotifyPutSchema>

export const TransportLineNotifyJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    lineNotifyAccessToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({
        description: 'The access token for the LINE Notify service. Stored in encrypted format.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportLineNotify resource is a collection of transports that carry dispatched alerts to the external LINE Notify service.',
    deprecated: false,
  })

export type TransportLineNotifyJsonldGetSchema = z.infer<typeof TransportLineNotifyJsonldGetSchema>

export const TransportLineNotifyJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    lineNotifyAccessToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({
        description: 'The access token for the LINE Notify service. Stored in encrypted format.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportLineNotify resource is a collection of transports that carry dispatched alerts to the external LINE Notify service.',
    deprecated: false,
  })

export type TransportLineNotifyJsonldPostSchema = z.infer<
  typeof TransportLineNotifyJsonldPostSchema
>

export const TransportLineNotifyJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    lineNotifyAccessToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({
        description: 'The access token for the LINE Notify service. Stored in encrypted format.',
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
  })
  .meta({
    description:
      'The TransportLineNotify resource is a collection of transports that carry dispatched alerts to the external LINE Notify service.',
    deprecated: false,
  })

export type TransportLineNotifyJsonldPutSchema = z.infer<typeof TransportLineNotifyJsonldPutSchema>

export const TransportLinkedInGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportLinkedIn resource is a collection of transports that carry dispatched alerts to the external LinkedIn service.',
    deprecated: false,
  })

export type TransportLinkedInGetSchema = z.infer<typeof TransportLinkedInGetSchema>

export const TransportLinkedInPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportLinkedIn resource is a collection of transports that carry dispatched alerts to the external LinkedIn service.',
    deprecated: false,
  })

export type TransportLinkedInPostSchema = z.infer<typeof TransportLinkedInPostSchema>

export const TransportLinkedInPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportLinkedIn resource is a collection of transports that carry dispatched alerts to the external LinkedIn service.',
    deprecated: false,
  })

export type TransportLinkedInPutSchema = z.infer<typeof TransportLinkedInPutSchema>

export const TransportLinkedInJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportLinkedIn resource is a collection of transports that carry dispatched alerts to the external LinkedIn service.',
    deprecated: false,
  })

export type TransportLinkedInJsonldGetSchema = z.infer<typeof TransportLinkedInJsonldGetSchema>

export const TransportLinkedInJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportLinkedIn resource is a collection of transports that carry dispatched alerts to the external LinkedIn service.',
    deprecated: false,
  })

export type TransportLinkedInJsonldPostSchema = z.infer<typeof TransportLinkedInJsonldPostSchema>

export const TransportLinkedInJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportLinkedIn resource is a collection of transports that carry dispatched alerts to the external LinkedIn service.',
    deprecated: false,
  })

export type TransportLinkedInJsonldPutSchema = z.infer<typeof TransportLinkedInJsonldPutSchema>

export const TransportMailjetGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMailjet resource is a collection of transports that carry dispatched alerts to the external MailJet service.',
    deprecated: false,
  })

export type TransportMailjetGetSchema = z.infer<typeof TransportMailjetGetSchema>

export const TransportMailjetPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMailjet resource is a collection of transports that carry dispatched alerts to the external MailJet service.',
    deprecated: false,
  })

export type TransportMailjetPostSchema = z.infer<typeof TransportMailjetPostSchema>

export const TransportMailjetPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportMailjet resource is a collection of transports that carry dispatched alerts to the external MailJet service.',
    deprecated: false,
  })

export type TransportMailjetPutSchema = z.infer<typeof TransportMailjetPutSchema>

export const TransportMailjetJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMailjet resource is a collection of transports that carry dispatched alerts to the external MailJet service.',
    deprecated: false,
  })

export type TransportMailjetJsonldGetSchema = z.infer<typeof TransportMailjetJsonldGetSchema>

export const TransportMailjetJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMailjet resource is a collection of transports that carry dispatched alerts to the external MailJet service.',
    deprecated: false,
  })

export type TransportMailjetJsonldPostSchema = z.infer<typeof TransportMailjetJsonldPostSchema>

export const TransportMailjetJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportMailjet resource is a collection of transports that carry dispatched alerts to the external MailJet service.',
    deprecated: false,
  })

export type TransportMailjetJsonldPutSchema = z.infer<typeof TransportMailjetJsonldPutSchema>

export const TransportMastodonGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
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
      .meta({ description: 'The host name for the Mastodon service (omit the "https://" part).' }),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMastodon resource is a collection of transports that carry dispatched alerts to the external Mastodon service.',
    deprecated: false,
  })

export type TransportMastodonGetSchema = z.infer<typeof TransportMastodonGetSchema>

export const TransportMastodonPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The host name for the Mastodon service (omit the "https://" part).' }),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMastodon resource is a collection of transports that carry dispatched alerts to the external Mastodon service.',
    deprecated: false,
  })

export type TransportMastodonPostSchema = z.infer<typeof TransportMastodonPostSchema>

export const TransportMastodonPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The host name for the Mastodon service (omit the "https://" part).' }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMastodon resource is a collection of transports that carry dispatched alerts to the external Mastodon service.',
    deprecated: false,
  })

export type TransportMastodonPutSchema = z.infer<typeof TransportMastodonPutSchema>

export const TransportMastodonJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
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
      .meta({ description: 'The host name for the Mastodon service (omit the "https://" part).' }),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMastodon resource is a collection of transports that carry dispatched alerts to the external Mastodon service.',
    deprecated: false,
  })

export type TransportMastodonJsonldGetSchema = z.infer<typeof TransportMastodonJsonldGetSchema>

export const TransportMastodonJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The host name for the Mastodon service (omit the "https://" part).' }),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMastodon resource is a collection of transports that carry dispatched alerts to the external Mastodon service.',
    deprecated: false,
  })

export type TransportMastodonJsonldPostSchema = z.infer<typeof TransportMastodonJsonldPostSchema>

export const TransportMastodonJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The host name for the Mastodon service (omit the "https://" part).' }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMastodon resource is a collection of transports that carry dispatched alerts to the external Mastodon service.',
    deprecated: false,
  })

export type TransportMastodonJsonldPutSchema = z.infer<typeof TransportMastodonJsonldPutSchema>

export const TransportMattermostGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMattermost resource is a collection of transports that carry dispatched alerts to the external Mattermost service.',
    deprecated: false,
  })

export type TransportMattermostGetSchema = z.infer<typeof TransportMattermostGetSchema>

export const TransportMattermostPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMattermost resource is a collection of transports that carry dispatched alerts to the external Mattermost service.',
    deprecated: false,
  })

export type TransportMattermostPostSchema = z.infer<typeof TransportMattermostPostSchema>

export const TransportMattermostPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportMattermost resource is a collection of transports that carry dispatched alerts to the external Mattermost service.',
    deprecated: false,
  })

export type TransportMattermostPutSchema = z.infer<typeof TransportMattermostPutSchema>

export const TransportMattermostJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMattermost resource is a collection of transports that carry dispatched alerts to the external Mattermost service.',
    deprecated: false,
  })

export type TransportMattermostJsonldGetSchema = z.infer<typeof TransportMattermostJsonldGetSchema>

export const TransportMattermostJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMattermost resource is a collection of transports that carry dispatched alerts to the external Mattermost service.',
    deprecated: false,
  })

export type TransportMattermostJsonldPostSchema = z.infer<
  typeof TransportMattermostJsonldPostSchema
>

export const TransportMattermostJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportMattermost resource is a collection of transports that carry dispatched alerts to the external Mattermost service.',
    deprecated: false,
  })

export type TransportMattermostJsonldPutSchema = z.infer<typeof TransportMattermostJsonldPutSchema>

export const TransportMercureGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMercure resource is a collection of transports that carry dispatched alerts to the external Mercure service.',
    deprecated: false,
  })

export type TransportMercureGetSchema = z.infer<typeof TransportMercureGetSchema>

export const TransportMercurePostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMercure resource is a collection of transports that carry dispatched alerts to the external Mercure service.',
    deprecated: false,
  })

export type TransportMercurePostSchema = z.infer<typeof TransportMercurePostSchema>

export const TransportMercurePutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportMercure resource is a collection of transports that carry dispatched alerts to the external Mercure service.',
    deprecated: false,
  })

export type TransportMercurePutSchema = z.infer<typeof TransportMercurePutSchema>

export const TransportMercureJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMercure resource is a collection of transports that carry dispatched alerts to the external Mercure service.',
    deprecated: false,
  })

export type TransportMercureJsonldGetSchema = z.infer<typeof TransportMercureJsonldGetSchema>

export const TransportMercureJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMercure resource is a collection of transports that carry dispatched alerts to the external Mercure service.',
    deprecated: false,
  })

export type TransportMercureJsonldPostSchema = z.infer<typeof TransportMercureJsonldPostSchema>

export const TransportMercureJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportMercure resource is a collection of transports that carry dispatched alerts to the external Mercure service.',
    deprecated: false,
  })

export type TransportMercureJsonldPutSchema = z.infer<typeof TransportMercureJsonldPutSchema>

export const TransportMessageBirdGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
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
      .meta({ description: 'The token for the MessageBird service. Stored in encrypted format.' }),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMessageBird resource is a collection of transports that carry dispatched alerts to the external MessageBird service.',
    deprecated: false,
  })

export type TransportMessageBirdGetSchema = z.infer<typeof TransportMessageBirdGetSchema>

export const TransportMessageBirdPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The token for the MessageBird service. Stored in encrypted format.' }),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMessageBird resource is a collection of transports that carry dispatched alerts to the external MessageBird service.',
    deprecated: false,
  })

export type TransportMessageBirdPostSchema = z.infer<typeof TransportMessageBirdPostSchema>

export const TransportMessageBirdPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The token for the MessageBird service. Stored in encrypted format.' }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMessageBird resource is a collection of transports that carry dispatched alerts to the external MessageBird service.',
    deprecated: false,
  })

export type TransportMessageBirdPutSchema = z.infer<typeof TransportMessageBirdPutSchema>

export const TransportMessageBirdJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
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
      .meta({ description: 'The token for the MessageBird service. Stored in encrypted format.' }),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMessageBird resource is a collection of transports that carry dispatched alerts to the external MessageBird service.',
    deprecated: false,
  })

export type TransportMessageBirdJsonldGetSchema = z.infer<
  typeof TransportMessageBirdJsonldGetSchema
>

export const TransportMessageBirdJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The token for the MessageBird service. Stored in encrypted format.' }),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMessageBird resource is a collection of transports that carry dispatched alerts to the external MessageBird service.',
    deprecated: false,
  })

export type TransportMessageBirdJsonldPostSchema = z.infer<
  typeof TransportMessageBirdJsonldPostSchema
>

export const TransportMessageBirdJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The token for the MessageBird service. Stored in encrypted format.' }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMessageBird resource is a collection of transports that carry dispatched alerts to the external MessageBird service.',
    deprecated: false,
  })

export type TransportMessageBirdJsonldPutSchema = z.infer<
  typeof TransportMessageBirdJsonldPutSchema
>

export const TransportMessageMediaGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMessageMedia resource is a collection of transports that carry dispatched alerts to the external MessageMedia service.',
    deprecated: false,
  })

export type TransportMessageMediaGetSchema = z.infer<typeof TransportMessageMediaGetSchema>

export const TransportMessageMediaPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMessageMedia resource is a collection of transports that carry dispatched alerts to the external MessageMedia service.',
    deprecated: false,
  })

export type TransportMessageMediaPostSchema = z.infer<typeof TransportMessageMediaPostSchema>

export const TransportMessageMediaPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportMessageMedia resource is a collection of transports that carry dispatched alerts to the external MessageMedia service.',
    deprecated: false,
  })

export type TransportMessageMediaPutSchema = z.infer<typeof TransportMessageMediaPutSchema>

export const TransportMessageMediaJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMessageMedia resource is a collection of transports that carry dispatched alerts to the external MessageMedia service.',
    deprecated: false,
  })

export type TransportMessageMediaJsonldGetSchema = z.infer<
  typeof TransportMessageMediaJsonldGetSchema
>

export const TransportMessageMediaJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMessageMedia resource is a collection of transports that carry dispatched alerts to the external MessageMedia service.',
    deprecated: false,
  })

export type TransportMessageMediaJsonldPostSchema = z.infer<
  typeof TransportMessageMediaJsonldPostSchema
>

export const TransportMessageMediaJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportMessageMedia resource is a collection of transports that carry dispatched alerts to the external MessageMedia service.',
    deprecated: false,
  })

export type TransportMessageMediaJsonldPutSchema = z.infer<
  typeof TransportMessageMediaJsonldPutSchema
>

export const TransportMicrosoftTeamsGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    microsoftTeamsPath: z
      .string()
      .max(1000)
      .nullable()
      .meta({
        description:
          "The path (has the following format: 'webhookb2/{uuid}@{uuid}/IncomingWebhook/{id}/{uuid}') for the Microsoft Teams service. Stored in encrypted format.",
      }),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMicrosoftTeams resource is a collection of transports that carry dispatched alerts to the external Microsoft Teams service.',
    deprecated: false,
  })

export type TransportMicrosoftTeamsGetSchema = z.infer<typeof TransportMicrosoftTeamsGetSchema>

export const TransportMicrosoftTeamsPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMicrosoftTeams resource is a collection of transports that carry dispatched alerts to the external Microsoft Teams service.',
    deprecated: false,
  })

export type TransportMicrosoftTeamsPostSchema = z.infer<typeof TransportMicrosoftTeamsPostSchema>

export const TransportMicrosoftTeamsPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportMicrosoftTeams resource is a collection of transports that carry dispatched alerts to the external Microsoft Teams service.',
    deprecated: false,
  })

export type TransportMicrosoftTeamsPutSchema = z.infer<typeof TransportMicrosoftTeamsPutSchema>

export const TransportMicrosoftTeamsJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    microsoftTeamsPath: z
      .string()
      .max(1000)
      .nullable()
      .meta({
        description:
          "The path (has the following format: 'webhookb2/{uuid}@{uuid}/IncomingWebhook/{id}/{uuid}') for the Microsoft Teams service. Stored in encrypted format.",
      }),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMicrosoftTeams resource is a collection of transports that carry dispatched alerts to the external Microsoft Teams service.',
    deprecated: false,
  })

export type TransportMicrosoftTeamsJsonldGetSchema = z.infer<
  typeof TransportMicrosoftTeamsJsonldGetSchema
>

export const TransportMicrosoftTeamsJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMicrosoftTeams resource is a collection of transports that carry dispatched alerts to the external Microsoft Teams service.',
    deprecated: false,
  })

export type TransportMicrosoftTeamsJsonldPostSchema = z.infer<
  typeof TransportMicrosoftTeamsJsonldPostSchema
>

export const TransportMicrosoftTeamsJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportMicrosoftTeams resource is a collection of transports that carry dispatched alerts to the external Microsoft Teams service.',
    deprecated: false,
  })

export type TransportMicrosoftTeamsJsonldPutSchema = z.infer<
  typeof TransportMicrosoftTeamsJsonldPutSchema
>

export const TransportMobytGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    mobytAccessToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The access token for the Mobyt service. Stored in encrypted format.' }),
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMobyt resource is a collection of transports that carry dispatched alerts to the external Mobyt service.',
    deprecated: false,
  })

export type TransportMobytGetSchema = z.infer<typeof TransportMobytGetSchema>

export const TransportMobytPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    mobytAccessToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The access token for the Mobyt service. Stored in encrypted format.' }),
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMobyt resource is a collection of transports that carry dispatched alerts to the external Mobyt service.',
    deprecated: false,
  })

export type TransportMobytPostSchema = z.infer<typeof TransportMobytPostSchema>

export const TransportMobytPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    mobytAccessToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The access token for the Mobyt service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportMobyt resource is a collection of transports that carry dispatched alerts to the external Mobyt service.',
    deprecated: false,
  })

export type TransportMobytPutSchema = z.infer<typeof TransportMobytPutSchema>

export const TransportMobytJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    mobytAccessToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The access token for the Mobyt service. Stored in encrypted format.' }),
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMobyt resource is a collection of transports that carry dispatched alerts to the external Mobyt service.',
    deprecated: false,
  })

export type TransportMobytJsonldGetSchema = z.infer<typeof TransportMobytJsonldGetSchema>

export const TransportMobytJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    mobytAccessToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The access token for the Mobyt service. Stored in encrypted format.' }),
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportMobyt resource is a collection of transports that carry dispatched alerts to the external Mobyt service.',
    deprecated: false,
  })

export type TransportMobytJsonldPostSchema = z.infer<typeof TransportMobytJsonldPostSchema>

export const TransportMobytJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    mobytAccessToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The access token for the Mobyt service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportMobyt resource is a collection of transports that carry dispatched alerts to the external Mobyt service.',
    deprecated: false,
  })

export type TransportMobytJsonldPutSchema = z.infer<typeof TransportMobytJsonldPutSchema>

export const TransportOctopushGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    octopushApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the Octopush service. Stored in encrypted format.' }),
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportOctopush resource is a collection of transports that carry dispatched alerts to the external Octopush service.',
    deprecated: false,
  })

export type TransportOctopushGetSchema = z.infer<typeof TransportOctopushGetSchema>

export const TransportOctopushPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    octopushApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the Octopush service. Stored in encrypted format.' }),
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportOctopush resource is a collection of transports that carry dispatched alerts to the external Octopush service.',
    deprecated: false,
  })

export type TransportOctopushPostSchema = z.infer<typeof TransportOctopushPostSchema>

export const TransportOctopushPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    octopushApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the Octopush service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportOctopush resource is a collection of transports that carry dispatched alerts to the external Octopush service.',
    deprecated: false,
  })

export type TransportOctopushPutSchema = z.infer<typeof TransportOctopushPutSchema>

export const TransportOctopushJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    octopushApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the Octopush service. Stored in encrypted format.' }),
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportOctopush resource is a collection of transports that carry dispatched alerts to the external Octopush service.',
    deprecated: false,
  })

export type TransportOctopushJsonldGetSchema = z.infer<typeof TransportOctopushJsonldGetSchema>

export const TransportOctopushJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    octopushApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the Octopush service. Stored in encrypted format.' }),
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportOctopush resource is a collection of transports that carry dispatched alerts to the external Octopush service.',
    deprecated: false,
  })

export type TransportOctopushJsonldPostSchema = z.infer<typeof TransportOctopushJsonldPostSchema>

export const TransportOctopushJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    octopushApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the Octopush service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportOctopush resource is a collection of transports that carry dispatched alerts to the external Octopush service.',
    deprecated: false,
  })

export type TransportOctopushJsonldPutSchema = z.infer<typeof TransportOctopushJsonldPutSchema>

export const TransportOneSignalGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    oneSignalApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({
        description: 'The API (auth) key for the One Signal service. Stored in encrypted format.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportOneSignal resource is a collection of transports that carry dispatched alerts to the external One Signal service.',
    deprecated: false,
  })

export type TransportOneSignalGetSchema = z.infer<typeof TransportOneSignalGetSchema>

export const TransportOneSignalPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    oneSignalApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({
        description: 'The API (auth) key for the One Signal service. Stored in encrypted format.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportOneSignal resource is a collection of transports that carry dispatched alerts to the external One Signal service.',
    deprecated: false,
  })

export type TransportOneSignalPostSchema = z.infer<typeof TransportOneSignalPostSchema>

export const TransportOneSignalPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    oneSignalApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({
        description: 'The API (auth) key for the One Signal service. Stored in encrypted format.',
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
  })
  .meta({
    description:
      'The TransportOneSignal resource is a collection of transports that carry dispatched alerts to the external One Signal service.',
    deprecated: false,
  })

export type TransportOneSignalPutSchema = z.infer<typeof TransportOneSignalPutSchema>

export const TransportOneSignalJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    oneSignalApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({
        description: 'The API (auth) key for the One Signal service. Stored in encrypted format.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportOneSignal resource is a collection of transports that carry dispatched alerts to the external One Signal service.',
    deprecated: false,
  })

export type TransportOneSignalJsonldGetSchema = z.infer<typeof TransportOneSignalJsonldGetSchema>

export const TransportOneSignalJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    oneSignalApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({
        description: 'The API (auth) key for the One Signal service. Stored in encrypted format.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportOneSignal resource is a collection of transports that carry dispatched alerts to the external One Signal service.',
    deprecated: false,
  })

export type TransportOneSignalJsonldPostSchema = z.infer<typeof TransportOneSignalJsonldPostSchema>

export const TransportOneSignalJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    oneSignalApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({
        description: 'The API (auth) key for the One Signal service. Stored in encrypted format.',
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
  })
  .meta({
    description:
      'The TransportOneSignal resource is a collection of transports that carry dispatched alerts to the external One Signal service.',
    deprecated: false,
  })

export type TransportOneSignalJsonldPutSchema = z.infer<typeof TransportOneSignalJsonldPutSchema>

export const TransportOpsgenieGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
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
      .meta({ description: 'The API key for the Opsgenie service. Stored in encrypted format.' }),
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportOpsgenie resource is a collection of transports that carry dispatched alerts to the external Opsgenie service.',
    deprecated: false,
  })

export type TransportOpsgenieGetSchema = z.infer<typeof TransportOpsgenieGetSchema>

export const TransportOpsgeniePostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The API key for the Opsgenie service. Stored in encrypted format.' }),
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportOpsgenie resource is a collection of transports that carry dispatched alerts to the external Opsgenie service.',
    deprecated: false,
  })

export type TransportOpsgeniePostSchema = z.infer<typeof TransportOpsgeniePostSchema>

export const TransportOpsgeniePutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The API key for the Opsgenie service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportOpsgenie resource is a collection of transports that carry dispatched alerts to the external Opsgenie service.',
    deprecated: false,
  })

export type TransportOpsgeniePutSchema = z.infer<typeof TransportOpsgeniePutSchema>

export const TransportOpsgenieJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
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
      .meta({ description: 'The API key for the Opsgenie service. Stored in encrypted format.' }),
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportOpsgenie resource is a collection of transports that carry dispatched alerts to the external Opsgenie service.',
    deprecated: false,
  })

export type TransportOpsgenieJsonldGetSchema = z.infer<typeof TransportOpsgenieJsonldGetSchema>

export const TransportOpsgenieJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The API key for the Opsgenie service. Stored in encrypted format.' }),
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportOpsgenie resource is a collection of transports that carry dispatched alerts to the external Opsgenie service.',
    deprecated: false,
  })

export type TransportOpsgenieJsonldPostSchema = z.infer<typeof TransportOpsgenieJsonldPostSchema>

export const TransportOpsgenieJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The API key for the Opsgenie service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportOpsgenie resource is a collection of transports that carry dispatched alerts to the external Opsgenie service.',
    deprecated: false,
  })

export type TransportOpsgenieJsonldPutSchema = z.infer<typeof TransportOpsgenieJsonldPutSchema>

export const TransportOrangeSmsGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportOrangeSms resource is a collection of transports that carry dispatched alerts to the external Orange SMS service.',
    deprecated: false,
  })

export type TransportOrangeSmsGetSchema = z.infer<typeof TransportOrangeSmsGetSchema>

export const TransportOrangeSmsPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportOrangeSms resource is a collection of transports that carry dispatched alerts to the external Orange SMS service.',
    deprecated: false,
  })

export type TransportOrangeSmsPostSchema = z.infer<typeof TransportOrangeSmsPostSchema>

export const TransportOrangeSmsPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportOrangeSms resource is a collection of transports that carry dispatched alerts to the external Orange SMS service.',
    deprecated: false,
  })

export type TransportOrangeSmsPutSchema = z.infer<typeof TransportOrangeSmsPutSchema>

export const TransportOrangeSmsJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportOrangeSms resource is a collection of transports that carry dispatched alerts to the external Orange SMS service.',
    deprecated: false,
  })

export type TransportOrangeSmsJsonldGetSchema = z.infer<typeof TransportOrangeSmsJsonldGetSchema>

export const TransportOrangeSmsJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportOrangeSms resource is a collection of transports that carry dispatched alerts to the external Orange SMS service.',
    deprecated: false,
  })

export type TransportOrangeSmsJsonldPostSchema = z.infer<typeof TransportOrangeSmsJsonldPostSchema>

export const TransportOrangeSmsJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportOrangeSms resource is a collection of transports that carry dispatched alerts to the external Orange SMS service.',
    deprecated: false,
  })

export type TransportOrangeSmsJsonldPutSchema = z.infer<typeof TransportOrangeSmsJsonldPutSchema>

export const TransportOvhCloudGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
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
        description: 'The application secret for the OVHcloud service. Stored in encrypted format.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportOvhCloud resource is a collection of transports that carry dispatched alerts to the external OVHcloud service.',
    deprecated: false,
  })

export type TransportOvhCloudGetSchema = z.infer<typeof TransportOvhCloudGetSchema>

export const TransportOvhCloudPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
        description: 'The application secret for the OVHcloud service. Stored in encrypted format.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportOvhCloud resource is a collection of transports that carry dispatched alerts to the external OVHcloud service.',
    deprecated: false,
  })

export type TransportOvhCloudPostSchema = z.infer<typeof TransportOvhCloudPostSchema>

export const TransportOvhCloudPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
        description: 'The application secret for the OVHcloud service. Stored in encrypted format.',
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
  })
  .meta({
    description:
      'The TransportOvhCloud resource is a collection of transports that carry dispatched alerts to the external OVHcloud service.',
    deprecated: false,
  })

export type TransportOvhCloudPutSchema = z.infer<typeof TransportOvhCloudPutSchema>

export const TransportOvhCloudJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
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
        description: 'The application secret for the OVHcloud service. Stored in encrypted format.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportOvhCloud resource is a collection of transports that carry dispatched alerts to the external OVHcloud service.',
    deprecated: false,
  })

export type TransportOvhCloudJsonldGetSchema = z.infer<typeof TransportOvhCloudJsonldGetSchema>

export const TransportOvhCloudJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
        description: 'The application secret for the OVHcloud service. Stored in encrypted format.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportOvhCloud resource is a collection of transports that carry dispatched alerts to the external OVHcloud service.',
    deprecated: false,
  })

export type TransportOvhCloudJsonldPostSchema = z.infer<typeof TransportOvhCloudJsonldPostSchema>

export const TransportOvhCloudJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
        description: 'The application secret for the OVHcloud service. Stored in encrypted format.',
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
  })
  .meta({
    description:
      'The TransportOvhCloud resource is a collection of transports that carry dispatched alerts to the external OVHcloud service.',
    deprecated: false,
  })

export type TransportOvhCloudJsonldPutSchema = z.infer<typeof TransportOvhCloudJsonldPutSchema>

export const TransportPagerDutyGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportPagerDuty resource is a collection of transports that carry dispatched alerts to the external Pager Duty service.',
    deprecated: false,
  })

export type TransportPagerDutyGetSchema = z.infer<typeof TransportPagerDutyGetSchema>

export const TransportPagerDutyPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportPagerDuty resource is a collection of transports that carry dispatched alerts to the external Pager Duty service.',
    deprecated: false,
  })

export type TransportPagerDutyPostSchema = z.infer<typeof TransportPagerDutyPostSchema>

export const TransportPagerDutyPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportPagerDuty resource is a collection of transports that carry dispatched alerts to the external Pager Duty service.',
    deprecated: false,
  })

export type TransportPagerDutyPutSchema = z.infer<typeof TransportPagerDutyPutSchema>

export const TransportPagerDutyJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportPagerDuty resource is a collection of transports that carry dispatched alerts to the external Pager Duty service.',
    deprecated: false,
  })

export type TransportPagerDutyJsonldGetSchema = z.infer<typeof TransportPagerDutyJsonldGetSchema>

export const TransportPagerDutyJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportPagerDuty resource is a collection of transports that carry dispatched alerts to the external Pager Duty service.',
    deprecated: false,
  })

export type TransportPagerDutyJsonldPostSchema = z.infer<typeof TransportPagerDutyJsonldPostSchema>

export const TransportPagerDutyJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportPagerDuty resource is a collection of transports that carry dispatched alerts to the external Pager Duty service.',
    deprecated: false,
  })

export type TransportPagerDutyJsonldPutSchema = z.infer<typeof TransportPagerDutyJsonldPutSchema>

export const TransportPagerTreeGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportPagerTree resource is a collection of transports that carry dispatched alerts to the external Pager Tree service.',
    deprecated: false,
  })

export type TransportPagerTreeGetSchema = z.infer<typeof TransportPagerTreeGetSchema>

export const TransportPagerTreePostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportPagerTree resource is a collection of transports that carry dispatched alerts to the external Pager Tree service.',
    deprecated: false,
  })

export type TransportPagerTreePostSchema = z.infer<typeof TransportPagerTreePostSchema>

export const TransportPagerTreePutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportPagerTree resource is a collection of transports that carry dispatched alerts to the external Pager Tree service.',
    deprecated: false,
  })

export type TransportPagerTreePutSchema = z.infer<typeof TransportPagerTreePutSchema>

export const TransportPagerTreeJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportPagerTree resource is a collection of transports that carry dispatched alerts to the external Pager Tree service.',
    deprecated: false,
  })

export type TransportPagerTreeJsonldGetSchema = z.infer<typeof TransportPagerTreeJsonldGetSchema>

export const TransportPagerTreeJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportPagerTree resource is a collection of transports that carry dispatched alerts to the external Pager Tree service.',
    deprecated: false,
  })

export type TransportPagerTreeJsonldPostSchema = z.infer<typeof TransportPagerTreeJsonldPostSchema>

export const TransportPagerTreeJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportPagerTree resource is a collection of transports that carry dispatched alerts to the external Pager Tree service.',
    deprecated: false,
  })

export type TransportPagerTreeJsonldPutSchema = z.infer<typeof TransportPagerTreeJsonldPutSchema>

export const TransportPlivoGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    plivoAuthId: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The auth ID for the Plivo service.' }),
    plivoAuthToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The auth token for the Plivo service. Stored in encrypted format.' }),
    plivoFrom: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The sender value for the Plivo service.' }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportPlivo resource is a collection of transports that carry dispatched alerts to the external Plivo service.',
    deprecated: false,
  })

export type TransportPlivoGetSchema = z.infer<typeof TransportPlivoGetSchema>

export const TransportPlivoPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    plivoAuthId: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The auth ID for the Plivo service.' }),
    plivoAuthToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The auth token for the Plivo service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportPlivo resource is a collection of transports that carry dispatched alerts to the external Plivo service.',
    deprecated: false,
  })

export type TransportPlivoPostSchema = z.infer<typeof TransportPlivoPostSchema>

export const TransportPlivoPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The auth token for the Plivo service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportPlivo resource is a collection of transports that carry dispatched alerts to the external Plivo service.',
    deprecated: false,
  })

export type TransportPlivoPutSchema = z.infer<typeof TransportPlivoPutSchema>

export const TransportPlivoJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    plivoAuthId: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The auth ID for the Plivo service.' }),
    plivoAuthToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The auth token for the Plivo service. Stored in encrypted format.' }),
    plivoFrom: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The sender value for the Plivo service.' }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportPlivo resource is a collection of transports that carry dispatched alerts to the external Plivo service.',
    deprecated: false,
  })

export type TransportPlivoJsonldGetSchema = z.infer<typeof TransportPlivoJsonldGetSchema>

export const TransportPlivoJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    plivoAuthId: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The auth ID for the Plivo service.' }),
    plivoAuthToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The auth token for the Plivo service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportPlivo resource is a collection of transports that carry dispatched alerts to the external Plivo service.',
    deprecated: false,
  })

export type TransportPlivoJsonldPostSchema = z.infer<typeof TransportPlivoJsonldPostSchema>

export const TransportPlivoJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The auth token for the Plivo service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportPlivo resource is a collection of transports that carry dispatched alerts to the external Plivo service.',
    deprecated: false,
  })

export type TransportPlivoJsonldPutSchema = z.infer<typeof TransportPlivoJsonldPutSchema>

export const TransportPushbulletGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportPushbullet resource is a collection of transports that carry dispatched alerts to the external Pushbullet service.',
    deprecated: false,
  })

export type TransportPushbulletGetSchema = z.infer<typeof TransportPushbulletGetSchema>

export const TransportPushbulletPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The TransportPushbullet resource is a collection of transports that carry dispatched alerts to the external Pushbullet service.',
    deprecated: false,
  })

export type TransportPushbulletPostSchema = z.infer<typeof TransportPushbulletPostSchema>

export const TransportPushbulletPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportPushbullet resource is a collection of transports that carry dispatched alerts to the external Pushbullet service.',
    deprecated: false,
  })

export type TransportPushbulletPutSchema = z.infer<typeof TransportPushbulletPutSchema>

export const TransportPushbulletJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportPushbullet resource is a collection of transports that carry dispatched alerts to the external Pushbullet service.',
    deprecated: false,
  })

export type TransportPushbulletJsonldGetSchema = z.infer<typeof TransportPushbulletJsonldGetSchema>

export const TransportPushbulletJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The TransportPushbullet resource is a collection of transports that carry dispatched alerts to the external Pushbullet service.',
    deprecated: false,
  })

export type TransportPushbulletJsonldPostSchema = z.infer<
  typeof TransportPushbulletJsonldPostSchema
>

export const TransportPushbulletJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportPushbullet resource is a collection of transports that carry dispatched alerts to the external Pushbullet service.',
    deprecated: false,
  })

export type TransportPushbulletJsonldPutSchema = z.infer<typeof TransportPushbulletJsonldPutSchema>

export const TransportPushoverGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    pushoverAppToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The app token for the Pushover service. Stored in encrypted format.' }),
    pushoverUserKey: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The user key for the Pushover service.' }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportPushover resource is a collection of transports that carry dispatched alerts to the external Pushover service.',
    deprecated: false,
  })

export type TransportPushoverGetSchema = z.infer<typeof TransportPushoverGetSchema>

export const TransportPushoverPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    pushoverAppToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The app token for the Pushover service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportPushover resource is a collection of transports that carry dispatched alerts to the external Pushover service.',
    deprecated: false,
  })

export type TransportPushoverPostSchema = z.infer<typeof TransportPushoverPostSchema>

export const TransportPushoverPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    pushoverAppToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The app token for the Pushover service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportPushover resource is a collection of transports that carry dispatched alerts to the external Pushover service.',
    deprecated: false,
  })

export type TransportPushoverPutSchema = z.infer<typeof TransportPushoverPutSchema>

export const TransportPushoverJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    pushoverAppToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The app token for the Pushover service. Stored in encrypted format.' }),
    pushoverUserKey: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The user key for the Pushover service.' }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportPushover resource is a collection of transports that carry dispatched alerts to the external Pushover service.',
    deprecated: false,
  })

export type TransportPushoverJsonldGetSchema = z.infer<typeof TransportPushoverJsonldGetSchema>

export const TransportPushoverJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    pushoverAppToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The app token for the Pushover service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportPushover resource is a collection of transports that carry dispatched alerts to the external Pushover service.',
    deprecated: false,
  })

export type TransportPushoverJsonldPostSchema = z.infer<typeof TransportPushoverJsonldPostSchema>

export const TransportPushoverJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    pushoverAppToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The app token for the Pushover service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportPushover resource is a collection of transports that carry dispatched alerts to the external Pushover service.',
    deprecated: false,
  })

export type TransportPushoverJsonldPutSchema = z.infer<typeof TransportPushoverJsonldPutSchema>

export const TransportPushyGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportPushy resource is a collection of transports that carry dispatched alerts to the external Pushy service.',
    deprecated: false,
  })

export type TransportPushyGetSchema = z.infer<typeof TransportPushyGetSchema>

export const TransportPushyPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The TransportPushy resource is a collection of transports that carry dispatched alerts to the external Pushy service.',
    deprecated: false,
  })

export type TransportPushyPostSchema = z.infer<typeof TransportPushyPostSchema>

export const TransportPushyPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportPushy resource is a collection of transports that carry dispatched alerts to the external Pushy service.',
    deprecated: false,
  })

export type TransportPushyPutSchema = z.infer<typeof TransportPushyPutSchema>

export const TransportPushyJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportPushy resource is a collection of transports that carry dispatched alerts to the external Pushy service.',
    deprecated: false,
  })

export type TransportPushyJsonldGetSchema = z.infer<typeof TransportPushyJsonldGetSchema>

export const TransportPushyJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The TransportPushy resource is a collection of transports that carry dispatched alerts to the external Pushy service.',
    deprecated: false,
  })

export type TransportPushyJsonldPostSchema = z.infer<typeof TransportPushyJsonldPostSchema>

export const TransportPushyJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportPushy resource is a collection of transports that carry dispatched alerts to the external Pushy service.',
    deprecated: false,
  })

export type TransportPushyJsonldPutSchema = z.infer<typeof TransportPushyJsonldPutSchema>

export const TransportRingCentralGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
  })
  .meta({
    description:
      'The TransportRingCentral resource is a collection of transports that carry dispatched alerts to the external Ring Central service.',
    deprecated: false,
  })

export type TransportRingCentralGetSchema = z.infer<typeof TransportRingCentralGetSchema>

export const TransportRingCentralPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The TransportRingCentral resource is a collection of transports that carry dispatched alerts to the external Ring Central service.',
    deprecated: false,
  })

export type TransportRingCentralPostSchema = z.infer<typeof TransportRingCentralPostSchema>

export const TransportRingCentralPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportRingCentral resource is a collection of transports that carry dispatched alerts to the external Ring Central service.',
    deprecated: false,
  })

export type TransportRingCentralPutSchema = z.infer<typeof TransportRingCentralPutSchema>

export const TransportRingCentralJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
  })
  .meta({
    description:
      'The TransportRingCentral resource is a collection of transports that carry dispatched alerts to the external Ring Central service.',
    deprecated: false,
  })

export type TransportRingCentralJsonldGetSchema = z.infer<
  typeof TransportRingCentralJsonldGetSchema
>

export const TransportRingCentralJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The TransportRingCentral resource is a collection of transports that carry dispatched alerts to the external Ring Central service.',
    deprecated: false,
  })

export type TransportRingCentralJsonldPostSchema = z.infer<
  typeof TransportRingCentralJsonldPostSchema
>

export const TransportRingCentralJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportRingCentral resource is a collection of transports that carry dispatched alerts to the external Ring Central service.',
    deprecated: false,
  })

export type TransportRingCentralJsonldPutSchema = z.infer<
  typeof TransportRingCentralJsonldPutSchema
>

export const TransportRocketChatGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
        description: 'The access token for the Rocket Chat service. Stored in encrypted format.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportRocketChat resource is a collection of transports that carry dispatched alerts to the external Rocket Chat service.',
    deprecated: false,
  })

export type TransportRocketChatGetSchema = z.infer<typeof TransportRocketChatGetSchema>

export const TransportRocketChatPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
        description: 'The access token for the Rocket Chat service. Stored in encrypted format.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportRocketChat resource is a collection of transports that carry dispatched alerts to the external Rocket Chat service.',
    deprecated: false,
  })

export type TransportRocketChatPostSchema = z.infer<typeof TransportRocketChatPostSchema>

export const TransportRocketChatPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
        description: 'The access token for the Rocket Chat service. Stored in encrypted format.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportRocketChat resource is a collection of transports that carry dispatched alerts to the external Rocket Chat service.',
    deprecated: false,
  })

export type TransportRocketChatPutSchema = z.infer<typeof TransportRocketChatPutSchema>

export const TransportRocketChatJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
        description: 'The access token for the Rocket Chat service. Stored in encrypted format.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportRocketChat resource is a collection of transports that carry dispatched alerts to the external Rocket Chat service.',
    deprecated: false,
  })

export type TransportRocketChatJsonldGetSchema = z.infer<typeof TransportRocketChatJsonldGetSchema>

export const TransportRocketChatJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
        description: 'The access token for the Rocket Chat service. Stored in encrypted format.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportRocketChat resource is a collection of transports that carry dispatched alerts to the external Rocket Chat service.',
    deprecated: false,
  })

export type TransportRocketChatJsonldPostSchema = z.infer<
  typeof TransportRocketChatJsonldPostSchema
>

export const TransportRocketChatJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
        description: 'The access token for the Rocket Chat service. Stored in encrypted format.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportRocketChat resource is a collection of transports that carry dispatched alerts to the external Rocket Chat service.',
    deprecated: false,
  })

export type TransportRocketChatJsonldPutSchema = z.infer<typeof TransportRocketChatJsonldPutSchema>

export const TransportSendberryGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
      .meta({ description: 'The password for the Sendberry service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportSendberry resource is a collection of transports that carry dispatched alerts to the external Sendberry service.',
    deprecated: false,
  })

export type TransportSendberryGetSchema = z.infer<typeof TransportSendberryGetSchema>

export const TransportSendberryPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
      .meta({ description: 'The password for the Sendberry service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportSendberry resource is a collection of transports that carry dispatched alerts to the external Sendberry service.',
    deprecated: false,
  })

export type TransportSendberryPostSchema = z.infer<typeof TransportSendberryPostSchema>

export const TransportSendberryPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The password for the Sendberry service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportSendberry resource is a collection of transports that carry dispatched alerts to the external Sendberry service.',
    deprecated: false,
  })

export type TransportSendberryPutSchema = z.infer<typeof TransportSendberryPutSchema>

export const TransportSendberryJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
      .meta({ description: 'The password for the Sendberry service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportSendberry resource is a collection of transports that carry dispatched alerts to the external Sendberry service.',
    deprecated: false,
  })

export type TransportSendberryJsonldGetSchema = z.infer<typeof TransportSendberryJsonldGetSchema>

export const TransportSendberryJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
      .meta({ description: 'The password for the Sendberry service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportSendberry resource is a collection of transports that carry dispatched alerts to the external Sendberry service.',
    deprecated: false,
  })

export type TransportSendberryJsonldPostSchema = z.infer<typeof TransportSendberryJsonldPostSchema>

export const TransportSendberryJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The password for the Sendberry service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportSendberry resource is a collection of transports that carry dispatched alerts to the external Sendberry service.',
    deprecated: false,
  })

export type TransportSendberryJsonldPutSchema = z.infer<typeof TransportSendberryJsonldPutSchema>

export const TransportSendinblueGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    sendinblueApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the Sendinblue service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportSendinblue resource is a collection of transports that carry dispatched alerts to the external Sendinblue service.',
    deprecated: false,
  })

export type TransportSendinblueGetSchema = z.infer<typeof TransportSendinblueGetSchema>

export const TransportSendinbluePostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    sendinblueApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the Sendinblue service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportSendinblue resource is a collection of transports that carry dispatched alerts to the external Sendinblue service.',
    deprecated: false,
  })

export type TransportSendinbluePostSchema = z.infer<typeof TransportSendinbluePostSchema>

export const TransportSendinbluePutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    sendinblueApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the Sendinblue service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportSendinblue resource is a collection of transports that carry dispatched alerts to the external Sendinblue service.',
    deprecated: false,
  })

export type TransportSendinbluePutSchema = z.infer<typeof TransportSendinbluePutSchema>

export const TransportSendinblueJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    sendinblueApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the Sendinblue service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportSendinblue resource is a collection of transports that carry dispatched alerts to the external Sendinblue service.',
    deprecated: false,
  })

export type TransportSendinblueJsonldGetSchema = z.infer<typeof TransportSendinblueJsonldGetSchema>

export const TransportSendinblueJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    sendinblueApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the Sendinblue service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportSendinblue resource is a collection of transports that carry dispatched alerts to the external Sendinblue service.',
    deprecated: false,
  })

export type TransportSendinblueJsonldPostSchema = z.infer<
  typeof TransportSendinblueJsonldPostSchema
>

export const TransportSendinblueJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    sendinblueApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the Sendinblue service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportSendinblue resource is a collection of transports that carry dispatched alerts to the external Sendinblue service.',
    deprecated: false,
  })

export type TransportSendinblueJsonldPutSchema = z.infer<typeof TransportSendinblueJsonldPutSchema>

export const TransportSimpleTextinGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
  })
  .meta({
    description:
      'The TransportSimpleTextin resource is a collection of transports that carry dispatched alerts to the external SimpleTextin service.',
    deprecated: false,
  })

export type TransportSimpleTextinGetSchema = z.infer<typeof TransportSimpleTextinGetSchema>

export const TransportSimpleTextinPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The TransportSimpleTextin resource is a collection of transports that carry dispatched alerts to the external SimpleTextin service.',
    deprecated: false,
  })

export type TransportSimpleTextinPostSchema = z.infer<typeof TransportSimpleTextinPostSchema>

export const TransportSimpleTextinPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportSimpleTextin resource is a collection of transports that carry dispatched alerts to the external SimpleTextin service.',
    deprecated: false,
  })

export type TransportSimpleTextinPutSchema = z.infer<typeof TransportSimpleTextinPutSchema>

export const TransportSimpleTextinJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
  })
  .meta({
    description:
      'The TransportSimpleTextin resource is a collection of transports that carry dispatched alerts to the external SimpleTextin service.',
    deprecated: false,
  })

export type TransportSimpleTextinJsonldGetSchema = z.infer<
  typeof TransportSimpleTextinJsonldGetSchema
>

export const TransportSimpleTextinJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The TransportSimpleTextin resource is a collection of transports that carry dispatched alerts to the external SimpleTextin service.',
    deprecated: false,
  })

export type TransportSimpleTextinJsonldPostSchema = z.infer<
  typeof TransportSimpleTextinJsonldPostSchema
>

export const TransportSimpleTextinJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportSimpleTextin resource is a collection of transports that carry dispatched alerts to the external SimpleTextin service.',
    deprecated: false,
  })

export type TransportSimpleTextinJsonldPutSchema = z.infer<
  typeof TransportSimpleTextinJsonldPutSchema
>

export const TransportSinchGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    sinchAuthToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The auth token for the Sinch service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportSinch resource is a collection of transports that carry dispatched alerts to the external Sinch service.',
    deprecated: false,
  })

export type TransportSinchGetSchema = z.infer<typeof TransportSinchGetSchema>

export const TransportSinchPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    sinchAuthToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The auth token for the Sinch service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportSinch resource is a collection of transports that carry dispatched alerts to the external Sinch service.',
    deprecated: false,
  })

export type TransportSinchPostSchema = z.infer<typeof TransportSinchPostSchema>

export const TransportSinchPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    sinchAuthToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The auth token for the Sinch service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportSinch resource is a collection of transports that carry dispatched alerts to the external Sinch service.',
    deprecated: false,
  })

export type TransportSinchPutSchema = z.infer<typeof TransportSinchPutSchema>

export const TransportSinchJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    sinchAuthToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The auth token for the Sinch service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportSinch resource is a collection of transports that carry dispatched alerts to the external Sinch service.',
    deprecated: false,
  })

export type TransportSinchJsonldGetSchema = z.infer<typeof TransportSinchJsonldGetSchema>

export const TransportSinchJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    sinchAuthToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The auth token for the Sinch service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportSinch resource is a collection of transports that carry dispatched alerts to the external Sinch service.',
    deprecated: false,
  })

export type TransportSinchJsonldPostSchema = z.infer<typeof TransportSinchJsonldPostSchema>

export const TransportSinchJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    sinchAuthToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The auth token for the Sinch service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportSinch resource is a collection of transports that carry dispatched alerts to the external Sinch service.',
    deprecated: false,
  })

export type TransportSinchJsonldPutSchema = z.infer<typeof TransportSinchJsonldPutSchema>

export const TransportSlackGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
  })
  .meta({
    description:
      'The TransportSlack resource is a collection of transports that carry dispatched alerts to the external Slack service.',
    deprecated: false,
  })

export type TransportSlackGetSchema = z.infer<typeof TransportSlackGetSchema>

export const TransportSlackPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The TransportSlack resource is a collection of transports that carry dispatched alerts to the external Slack service.',
    deprecated: false,
  })

export type TransportSlackPostSchema = z.infer<typeof TransportSlackPostSchema>

export const TransportSlackPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportSlack resource is a collection of transports that carry dispatched alerts to the external Slack service.',
    deprecated: false,
  })

export type TransportSlackPutSchema = z.infer<typeof TransportSlackPutSchema>

export const TransportSlackJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
  })
  .meta({
    description:
      'The TransportSlack resource is a collection of transports that carry dispatched alerts to the external Slack service.',
    deprecated: false,
  })

export type TransportSlackJsonldGetSchema = z.infer<typeof TransportSlackJsonldGetSchema>

export const TransportSlackJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The TransportSlack resource is a collection of transports that carry dispatched alerts to the external Slack service.',
    deprecated: false,
  })

export type TransportSlackJsonldPostSchema = z.infer<typeof TransportSlackJsonldPostSchema>

export const TransportSlackJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportSlack resource is a collection of transports that carry dispatched alerts to the external Slack service.',
    deprecated: false,
  })

export type TransportSlackJsonldPutSchema = z.infer<typeof TransportSlackJsonldPutSchema>

export const TransportSms77GetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
  })
  .meta({
    description:
      'The TransportSms77 resource is a collection of transports that carry dispatched alerts to the external sms77 service.',
    deprecated: false,
  })

export type TransportSms77GetSchema = z.infer<typeof TransportSms77GetSchema>

export const TransportSms77PostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The TransportSms77 resource is a collection of transports that carry dispatched alerts to the external sms77 service.',
    deprecated: false,
  })

export type TransportSms77PostSchema = z.infer<typeof TransportSms77PostSchema>

export const TransportSms77PutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportSms77 resource is a collection of transports that carry dispatched alerts to the external sms77 service.',
    deprecated: false,
  })

export type TransportSms77PutSchema = z.infer<typeof TransportSms77PutSchema>

export const TransportSms77JsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
  })
  .meta({
    description:
      'The TransportSms77 resource is a collection of transports that carry dispatched alerts to the external sms77 service.',
    deprecated: false,
  })

export type TransportSms77JsonldGetSchema = z.infer<typeof TransportSms77JsonldGetSchema>

export const TransportSms77JsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The TransportSms77 resource is a collection of transports that carry dispatched alerts to the external sms77 service.',
    deprecated: false,
  })

export type TransportSms77JsonldPostSchema = z.infer<typeof TransportSms77JsonldPostSchema>

export const TransportSms77JsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportSms77 resource is a collection of transports that carry dispatched alerts to the external sms77 service.',
    deprecated: false,
  })

export type TransportSms77JsonldPutSchema = z.infer<typeof TransportSms77JsonldPutSchema>

export const TransportSmsBiurasGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    smsBiurasApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the SMSBIURAS service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportSmsBiuras resource is a collection of transports that carry dispatched alerts to the external SMSBIURAS service.',
    deprecated: false,
  })

export type TransportSmsBiurasGetSchema = z.infer<typeof TransportSmsBiurasGetSchema>

export const TransportSmsBiurasPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    smsBiurasApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the SMSBIURAS service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportSmsBiuras resource is a collection of transports that carry dispatched alerts to the external SMSBIURAS service.',
    deprecated: false,
  })

export type TransportSmsBiurasPostSchema = z.infer<typeof TransportSmsBiurasPostSchema>

export const TransportSmsBiurasPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    smsBiurasApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the SMSBIURAS service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportSmsBiuras resource is a collection of transports that carry dispatched alerts to the external SMSBIURAS service.',
    deprecated: false,
  })

export type TransportSmsBiurasPutSchema = z.infer<typeof TransportSmsBiurasPutSchema>

export const TransportSmsBiurasJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    smsBiurasApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the SMSBIURAS service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportSmsBiuras resource is a collection of transports that carry dispatched alerts to the external SMSBIURAS service.',
    deprecated: false,
  })

export type TransportSmsBiurasJsonldGetSchema = z.infer<typeof TransportSmsBiurasJsonldGetSchema>

export const TransportSmsBiurasJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    smsBiurasApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the SMSBIURAS service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportSmsBiuras resource is a collection of transports that carry dispatched alerts to the external SMSBIURAS service.',
    deprecated: false,
  })

export type TransportSmsBiurasJsonldPostSchema = z.infer<typeof TransportSmsBiurasJsonldPostSchema>

export const TransportSmsBiurasJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    smsBiurasApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the SMSBIURAS service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportSmsBiuras resource is a collection of transports that carry dispatched alerts to the external SMSBIURAS service.',
    deprecated: false,
  })

export type TransportSmsBiurasJsonldPutSchema = z.infer<typeof TransportSmsBiurasJsonldPutSchema>

export const TransportSmsFactorGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
      .meta({ description: 'The token for the SMSFactor service. Stored in encrypted format.' }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportSmsFactor resource is a collection of transports that carry dispatched alerts to the external SMSFactor service.',
    deprecated: false,
  })

export type TransportSmsFactorGetSchema = z.infer<typeof TransportSmsFactorGetSchema>

export const TransportSmsFactorPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
      .meta({ description: 'The token for the SMSFactor service. Stored in encrypted format.' }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportSmsFactor resource is a collection of transports that carry dispatched alerts to the external SMSFactor service.',
    deprecated: false,
  })

export type TransportSmsFactorPostSchema = z.infer<typeof TransportSmsFactorPostSchema>

export const TransportSmsFactorPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The token for the SMSFactor service. Stored in encrypted format.' }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportSmsFactor resource is a collection of transports that carry dispatched alerts to the external SMSFactor service.',
    deprecated: false,
  })

export type TransportSmsFactorPutSchema = z.infer<typeof TransportSmsFactorPutSchema>

export const TransportSmsFactorJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
      .meta({ description: 'The token for the SMSFactor service. Stored in encrypted format.' }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportSmsFactor resource is a collection of transports that carry dispatched alerts to the external SMSFactor service.',
    deprecated: false,
  })

export type TransportSmsFactorJsonldGetSchema = z.infer<typeof TransportSmsFactorJsonldGetSchema>

export const TransportSmsFactorJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
      .meta({ description: 'The token for the SMSFactor service. Stored in encrypted format.' }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportSmsFactor resource is a collection of transports that carry dispatched alerts to the external SMSFactor service.',
    deprecated: false,
  })

export type TransportSmsFactorJsonldPostSchema = z.infer<typeof TransportSmsFactorJsonldPostSchema>

export const TransportSmsFactorJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The token for the SMSFactor service. Stored in encrypted format.' }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportSmsFactor resource is a collection of transports that carry dispatched alerts to the external SMSFactor service.',
    deprecated: false,
  })

export type TransportSmsFactorJsonldPutSchema = z.infer<typeof TransportSmsFactorJsonldPutSchema>

export const TransportSmsapiGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
      .meta({ description: 'The API token for the SMS API service. Stored in encrypted format.' }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportSmsapi resource is a collection of transports that carry dispatched alerts to the external SMS API service.',
    deprecated: false,
  })

export type TransportSmsapiGetSchema = z.infer<typeof TransportSmsapiGetSchema>

export const TransportSmsapiPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    smsapiFrom: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The sender name for the SMS API service.' }),
    smsapiToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API token for the SMS API service. Stored in encrypted format.' }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportSmsapi resource is a collection of transports that carry dispatched alerts to the external SMS API service.',
    deprecated: false,
  })

export type TransportSmsapiPostSchema = z.infer<typeof TransportSmsapiPostSchema>

export const TransportSmsapiPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The API token for the SMS API service. Stored in encrypted format.' }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportSmsapi resource is a collection of transports that carry dispatched alerts to the external SMS API service.',
    deprecated: false,
  })

export type TransportSmsapiPutSchema = z.infer<typeof TransportSmsapiPutSchema>

export const TransportSmsapiJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
      .meta({ description: 'The API token for the SMS API service. Stored in encrypted format.' }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportSmsapi resource is a collection of transports that carry dispatched alerts to the external SMS API service.',
    deprecated: false,
  })

export type TransportSmsapiJsonldGetSchema = z.infer<typeof TransportSmsapiJsonldGetSchema>

export const TransportSmsapiJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    smsapiFrom: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The sender name for the SMS API service.' }),
    smsapiToken: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API token for the SMS API service. Stored in encrypted format.' }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportSmsapi resource is a collection of transports that carry dispatched alerts to the external SMS API service.',
    deprecated: false,
  })

export type TransportSmsapiJsonldPostSchema = z.infer<typeof TransportSmsapiJsonldPostSchema>

export const TransportSmsapiJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The API token for the SMS API service. Stored in encrypted format.' }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportSmsapi resource is a collection of transports that carry dispatched alerts to the external SMS API service.',
    deprecated: false,
  })

export type TransportSmsapiJsonldPutSchema = z.infer<typeof TransportSmsapiJsonldPutSchema>

export const TransportSmscGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
      .meta({ description: 'The API password for the Smsc service. Stored in encrypted format.' }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportSmsc resource is a collection of transports that carry dispatched alerts to the external Smsc service.',
    deprecated: false,
  })

export type TransportSmscGetSchema = z.infer<typeof TransportSmscGetSchema>

export const TransportSmscPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
      .meta({ description: 'The API password for the Smsc service. Stored in encrypted format.' }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportSmsc resource is a collection of transports that carry dispatched alerts to the external Smsc service.',
    deprecated: false,
  })

export type TransportSmscPostSchema = z.infer<typeof TransportSmscPostSchema>

export const TransportSmscPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The API password for the Smsc service. Stored in encrypted format.' }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportSmsc resource is a collection of transports that carry dispatched alerts to the external Smsc service.',
    deprecated: false,
  })

export type TransportSmscPutSchema = z.infer<typeof TransportSmscPutSchema>

export const TransportSmscJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
      .meta({ description: 'The API password for the Smsc service. Stored in encrypted format.' }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportSmsc resource is a collection of transports that carry dispatched alerts to the external Smsc service.',
    deprecated: false,
  })

export type TransportSmscJsonldGetSchema = z.infer<typeof TransportSmscJsonldGetSchema>

export const TransportSmscJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
      .meta({ description: 'The API password for the Smsc service. Stored in encrypted format.' }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportSmsc resource is a collection of transports that carry dispatched alerts to the external Smsc service.',
    deprecated: false,
  })

export type TransportSmscJsonldPostSchema = z.infer<typeof TransportSmscJsonldPostSchema>

export const TransportSmscJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The API password for the Smsc service. Stored in encrypted format.' }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportSmsc resource is a collection of transports that carry dispatched alerts to the external Smsc service.',
    deprecated: false,
  })

export type TransportSmscJsonldPutSchema = z.infer<typeof TransportSmscJsonldPutSchema>

export const TransportSmsmodeGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    smsmodeApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the Smsmode service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportSmsmode resource is a collection of transports that carry dispatched alerts to the external Smsmode service.',
    deprecated: false,
  })

export type TransportSmsmodeGetSchema = z.infer<typeof TransportSmsmodeGetSchema>

export const TransportSmsmodePostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    smsmodeApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the Smsmode service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportSmsmode resource is a collection of transports that carry dispatched alerts to the external Smsmode service.',
    deprecated: false,
  })

export type TransportSmsmodePostSchema = z.infer<typeof TransportSmsmodePostSchema>

export const TransportSmsmodePutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    smsmodeApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the Smsmode service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportSmsmode resource is a collection of transports that carry dispatched alerts to the external Smsmode service.',
    deprecated: false,
  })

export type TransportSmsmodePutSchema = z.infer<typeof TransportSmsmodePutSchema>

export const TransportSmsmodeJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
      .exactOptional(),
    smsmodeApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the Smsmode service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportSmsmode resource is a collection of transports that carry dispatched alerts to the external Smsmode service.',
    deprecated: false,
  })

export type TransportSmsmodeJsonldGetSchema = z.infer<typeof TransportSmsmodeJsonldGetSchema>

export const TransportSmsmodeJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    smsmodeApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the Smsmode service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportSmsmode resource is a collection of transports that carry dispatched alerts to the external Smsmode service.',
    deprecated: false,
  })

export type TransportSmsmodeJsonldPostSchema = z.infer<typeof TransportSmsmodeJsonldPostSchema>

export const TransportSmsmodeJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    smsmodeApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the Smsmode service. Stored in encrypted format.' }),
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
  })
  .meta({
    description:
      'The TransportSmsmode resource is a collection of transports that carry dispatched alerts to the external Smsmode service.',
    deprecated: false,
  })

export type TransportSmsmodeJsonldPutSchema = z.infer<typeof TransportSmsmodeJsonldPutSchema>

export const TransportSpotHitGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
      .meta({ description: 'The API token for the Spot-Hit service. Stored in encrypted format.' }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportSpotHit resource is a collection of transports that carry dispatched alerts to the external Spot-Hit service.',
    deprecated: false,
  })

export type TransportSpotHitGetSchema = z.infer<typeof TransportSpotHitGetSchema>

export const TransportSpotHitPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
      .meta({ description: 'The API token for the Spot-Hit service. Stored in encrypted format.' }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportSpotHit resource is a collection of transports that carry dispatched alerts to the external Spot-Hit service.',
    deprecated: false,
  })

export type TransportSpotHitPostSchema = z.infer<typeof TransportSpotHitPostSchema>

export const TransportSpotHitPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The API token for the Spot-Hit service. Stored in encrypted format.' }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportSpotHit resource is a collection of transports that carry dispatched alerts to the external Spot-Hit service.',
    deprecated: false,
  })

export type TransportSpotHitPutSchema = z.infer<typeof TransportSpotHitPutSchema>

export const TransportSpotHitJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
      .meta({ description: 'The API token for the Spot-Hit service. Stored in encrypted format.' }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportSpotHit resource is a collection of transports that carry dispatched alerts to the external Spot-Hit service.',
    deprecated: false,
  })

export type TransportSpotHitJsonldGetSchema = z.infer<typeof TransportSpotHitJsonldGetSchema>

export const TransportSpotHitJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
      .meta({ description: 'The API token for the Spot-Hit service. Stored in encrypted format.' }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportSpotHit resource is a collection of transports that carry dispatched alerts to the external Spot-Hit service.',
    deprecated: false,
  })

export type TransportSpotHitJsonldPostSchema = z.infer<typeof TransportSpotHitJsonldPostSchema>

export const TransportSpotHitJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The API token for the Spot-Hit service. Stored in encrypted format.' }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
  })
  .meta({
    description:
      'The TransportSpotHit resource is a collection of transports that carry dispatched alerts to the external Spot-Hit service.',
    deprecated: false,
  })

export type TransportSpotHitJsonldPutSchema = z.infer<typeof TransportSpotHitJsonldPutSchema>

export const TransportTelegramGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
  })
  .meta({
    description:
      'The TransportTelegram resource is a collection of transports that carry dispatched alerts to the external Telegram service.',
    deprecated: false,
  })

export type TransportTelegramGetSchema = z.infer<typeof TransportTelegramGetSchema>

export const TransportTelegramPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The TransportTelegram resource is a collection of transports that carry dispatched alerts to the external Telegram service.',
    deprecated: false,
  })

export type TransportTelegramPostSchema = z.infer<typeof TransportTelegramPostSchema>

export const TransportTelegramPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportTelegram resource is a collection of transports that carry dispatched alerts to the external Telegram service.',
    deprecated: false,
  })

export type TransportTelegramPutSchema = z.infer<typeof TransportTelegramPutSchema>

export const TransportTelegramJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
  })
  .meta({
    description:
      'The TransportTelegram resource is a collection of transports that carry dispatched alerts to the external Telegram service.',
    deprecated: false,
  })

export type TransportTelegramJsonldGetSchema = z.infer<typeof TransportTelegramJsonldGetSchema>

export const TransportTelegramJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The TransportTelegram resource is a collection of transports that carry dispatched alerts to the external Telegram service.',
    deprecated: false,
  })

export type TransportTelegramJsonldPostSchema = z.infer<typeof TransportTelegramJsonldPostSchema>

export const TransportTelegramJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportTelegram resource is a collection of transports that carry dispatched alerts to the external Telegram service.',
    deprecated: false,
  })

export type TransportTelegramJsonldPutSchema = z.infer<typeof TransportTelegramJsonldPutSchema>

export const TransportTelnyxGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
  })
  .meta({
    description:
      'The TransportTelnyx resource is a collection of transports that carry dispatched alerts to the external Telnyx service.',
    deprecated: false,
  })

export type TransportTelnyxGetSchema = z.infer<typeof TransportTelnyxGetSchema>

export const TransportTelnyxPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The TransportTelnyx resource is a collection of transports that carry dispatched alerts to the external Telnyx service.',
    deprecated: false,
  })

export type TransportTelnyxPostSchema = z.infer<typeof TransportTelnyxPostSchema>

export const TransportTelnyxPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportTelnyx resource is a collection of transports that carry dispatched alerts to the external Telnyx service.',
    deprecated: false,
  })

export type TransportTelnyxPutSchema = z.infer<typeof TransportTelnyxPutSchema>

export const TransportTelnyxJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
  })
  .meta({
    description:
      'The TransportTelnyx resource is a collection of transports that carry dispatched alerts to the external Telnyx service.',
    deprecated: false,
  })

export type TransportTelnyxJsonldGetSchema = z.infer<typeof TransportTelnyxJsonldGetSchema>

export const TransportTelnyxJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The TransportTelnyx resource is a collection of transports that carry dispatched alerts to the external Telnyx service.',
    deprecated: false,
  })

export type TransportTelnyxJsonldPostSchema = z.infer<typeof TransportTelnyxJsonldPostSchema>

export const TransportTelnyxJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportTelnyx resource is a collection of transports that carry dispatched alerts to the external Telnyx service.',
    deprecated: false,
  })

export type TransportTelnyxJsonldPutSchema = z.infer<typeof TransportTelnyxJsonldPutSchema>

export const TransportTermiiGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
  })
  .meta({
    description:
      'The TransportTermii resource is a collection of transports that carry dispatched alerts to the external Termii service.',
    deprecated: false,
  })

export type TransportTermiiGetSchema = z.infer<typeof TransportTermiiGetSchema>

export const TransportTermiiPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The TransportTermii resource is a collection of transports that carry dispatched alerts to the external Termii service.',
    deprecated: false,
  })

export type TransportTermiiPostSchema = z.infer<typeof TransportTermiiPostSchema>

export const TransportTermiiPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportTermii resource is a collection of transports that carry dispatched alerts to the external Termii service.',
    deprecated: false,
  })

export type TransportTermiiPutSchema = z.infer<typeof TransportTermiiPutSchema>

export const TransportTermiiJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
  })
  .meta({
    description:
      'The TransportTermii resource is a collection of transports that carry dispatched alerts to the external Termii service.',
    deprecated: false,
  })

export type TransportTermiiJsonldGetSchema = z.infer<typeof TransportTermiiJsonldGetSchema>

export const TransportTermiiJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The TransportTermii resource is a collection of transports that carry dispatched alerts to the external Termii service.',
    deprecated: false,
  })

export type TransportTermiiJsonldPostSchema = z.infer<typeof TransportTermiiJsonldPostSchema>

export const TransportTermiiJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportTermii resource is a collection of transports that carry dispatched alerts to the external Termii service.',
    deprecated: false,
  })

export type TransportTermiiJsonldPutSchema = z.infer<typeof TransportTermiiJsonldPutSchema>

export const TransportTrelloGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
      .meta({ description: 'The API token for the Trello service. Stored in encrypted format.' }),
    trelloListId: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The list ID for the Trello service.' }),
  })
  .meta({
    description:
      'The TransportTrello resource is a collection of transports that carry dispatched alerts to the external Trello service.',
    deprecated: false,
  })

export type TransportTrelloGetSchema = z.infer<typeof TransportTrelloGetSchema>

export const TransportTrelloPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
      .meta({ description: 'The API token for the Trello service. Stored in encrypted format.' }),
    trelloListId: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The list ID for the Trello service.' }),
  })
  .meta({
    description:
      'The TransportTrello resource is a collection of transports that carry dispatched alerts to the external Trello service.',
    deprecated: false,
  })

export type TransportTrelloPostSchema = z.infer<typeof TransportTrelloPostSchema>

export const TransportTrelloPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The API token for the Trello service. Stored in encrypted format.' }),
    trelloListId: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The list ID for the Trello service.' }),
  })
  .meta({
    description:
      'The TransportTrello resource is a collection of transports that carry dispatched alerts to the external Trello service.',
    deprecated: false,
  })

export type TransportTrelloPutSchema = z.infer<typeof TransportTrelloPutSchema>

export const TransportTrelloJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
      .meta({ description: 'The API token for the Trello service. Stored in encrypted format.' }),
    trelloListId: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The list ID for the Trello service.' }),
  })
  .meta({
    description:
      'The TransportTrello resource is a collection of transports that carry dispatched alerts to the external Trello service.',
    deprecated: false,
  })

export type TransportTrelloJsonldGetSchema = z.infer<typeof TransportTrelloJsonldGetSchema>

export const TransportTrelloJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
      .meta({ description: 'The API token for the Trello service. Stored in encrypted format.' }),
    trelloListId: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The list ID for the Trello service.' }),
  })
  .meta({
    description:
      'The TransportTrello resource is a collection of transports that carry dispatched alerts to the external Trello service.',
    deprecated: false,
  })

export type TransportTrelloJsonldPostSchema = z.infer<typeof TransportTrelloJsonldPostSchema>

export const TransportTrelloJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The API token for the Trello service. Stored in encrypted format.' }),
    trelloListId: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The list ID for the Trello service.' }),
  })
  .meta({
    description:
      'The TransportTrello resource is a collection of transports that carry dispatched alerts to the external Trello service.',
    deprecated: false,
  })

export type TransportTrelloJsonldPutSchema = z.infer<typeof TransportTrelloJsonldPutSchema>

export const TransportTurboSmsGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
  })
  .meta({
    description:
      'The TransportTurboSms resource is a collection of transports that carry dispatched alerts to the external TurboSms service.',
    deprecated: false,
  })

export type TransportTurboSmsGetSchema = z.infer<typeof TransportTurboSmsGetSchema>

export const TransportTurboSmsPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The TransportTurboSms resource is a collection of transports that carry dispatched alerts to the external TurboSms service.',
    deprecated: false,
  })

export type TransportTurboSmsPostSchema = z.infer<typeof TransportTurboSmsPostSchema>

export const TransportTurboSmsPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportTurboSms resource is a collection of transports that carry dispatched alerts to the external TurboSms service.',
    deprecated: false,
  })

export type TransportTurboSmsPutSchema = z.infer<typeof TransportTurboSmsPutSchema>

export const TransportTurboSmsJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
  })
  .meta({
    description:
      'The TransportTurboSms resource is a collection of transports that carry dispatched alerts to the external TurboSms service.',
    deprecated: false,
  })

export type TransportTurboSmsJsonldGetSchema = z.infer<typeof TransportTurboSmsJsonldGetSchema>

export const TransportTurboSmsJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The TransportTurboSms resource is a collection of transports that carry dispatched alerts to the external TurboSms service.',
    deprecated: false,
  })

export type TransportTurboSmsJsonldPostSchema = z.infer<typeof TransportTurboSmsJsonldPostSchema>

export const TransportTurboSmsJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportTurboSms resource is a collection of transports that carry dispatched alerts to the external TurboSms service.',
    deprecated: false,
  })

export type TransportTurboSmsJsonldPutSchema = z.infer<typeof TransportTurboSmsJsonldPutSchema>

export const TransportTwilioGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
  })
  .meta({
    description:
      'The TransportTwilio resource is a collection of transports that carry dispatched alerts to the external Twilio service.',
    deprecated: false,
  })

export type TransportTwilioGetSchema = z.infer<typeof TransportTwilioGetSchema>

export const TransportTwilioPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The TransportTwilio resource is a collection of transports that carry dispatched alerts to the external Twilio service.',
    deprecated: false,
  })

export type TransportTwilioPostSchema = z.infer<typeof TransportTwilioPostSchema>

export const TransportTwilioPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportTwilio resource is a collection of transports that carry dispatched alerts to the external Twilio service.',
    deprecated: false,
  })

export type TransportTwilioPutSchema = z.infer<typeof TransportTwilioPutSchema>

export const TransportTwilioJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
  })
  .meta({
    description:
      'The TransportTwilio resource is a collection of transports that carry dispatched alerts to the external Twilio service.',
    deprecated: false,
  })

export type TransportTwilioJsonldGetSchema = z.infer<typeof TransportTwilioJsonldGetSchema>

export const TransportTwilioJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The TransportTwilio resource is a collection of transports that carry dispatched alerts to the external Twilio service.',
    deprecated: false,
  })

export type TransportTwilioJsonldPostSchema = z.infer<typeof TransportTwilioJsonldPostSchema>

export const TransportTwilioJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportTwilio resource is a collection of transports that carry dispatched alerts to the external Twilio service.',
    deprecated: false,
  })

export type TransportTwilioJsonldPutSchema = z.infer<typeof TransportTwilioJsonldPutSchema>

export const TransportTwitterGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
  })
  .meta({
    description:
      'The TransportTwitter resource is a collection of transports that carry dispatched alerts to the external Twitter service.',
    deprecated: false,
  })

export type TransportTwitterGetSchema = z.infer<typeof TransportTwitterGetSchema>

export const TransportTwitterPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The TransportTwitter resource is a collection of transports that carry dispatched alerts to the external Twitter service.',
    deprecated: false,
  })

export type TransportTwitterPostSchema = z.infer<typeof TransportTwitterPostSchema>

export const TransportTwitterPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportTwitter resource is a collection of transports that carry dispatched alerts to the external Twitter service.',
    deprecated: false,
  })

export type TransportTwitterPutSchema = z.infer<typeof TransportTwitterPutSchema>

export const TransportTwitterJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
  })
  .meta({
    description:
      'The TransportTwitter resource is a collection of transports that carry dispatched alerts to the external Twitter service.',
    deprecated: false,
  })

export type TransportTwitterJsonldGetSchema = z.infer<typeof TransportTwitterJsonldGetSchema>

export const TransportTwitterJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The TransportTwitter resource is a collection of transports that carry dispatched alerts to the external Twitter service.',
    deprecated: false,
  })

export type TransportTwitterJsonldPostSchema = z.infer<typeof TransportTwitterJsonldPostSchema>

export const TransportTwitterJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportTwitter resource is a collection of transports that carry dispatched alerts to the external Twitter service.',
    deprecated: false,
  })

export type TransportTwitterJsonldPutSchema = z.infer<typeof TransportTwitterJsonldPutSchema>

export const TransportVonageGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
  })
  .meta({
    description:
      'The TransportVonage resource is a collection of transports that carry dispatched alerts to the external Vonage service.',
    deprecated: false,
  })

export type TransportVonageGetSchema = z.infer<typeof TransportVonageGetSchema>

export const TransportVonagePostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The TransportVonage resource is a collection of transports that carry dispatched alerts to the external Vonage service.',
    deprecated: false,
  })

export type TransportVonagePostSchema = z.infer<typeof TransportVonagePostSchema>

export const TransportVonagePutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportVonage resource is a collection of transports that carry dispatched alerts to the external Vonage service.',
    deprecated: false,
  })

export type TransportVonagePutSchema = z.infer<typeof TransportVonagePutSchema>

export const TransportVonageJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
  })
  .meta({
    description:
      'The TransportVonage resource is a collection of transports that carry dispatched alerts to the external Vonage service.',
    deprecated: false,
  })

export type TransportVonageJsonldGetSchema = z.infer<typeof TransportVonageJsonldGetSchema>

export const TransportVonageJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The TransportVonage resource is a collection of transports that carry dispatched alerts to the external Vonage service.',
    deprecated: false,
  })

export type TransportVonageJsonldPostSchema = z.infer<typeof TransportVonageJsonldPostSchema>

export const TransportVonageJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportVonage resource is a collection of transports that carry dispatched alerts to the external Vonage service.',
    deprecated: false,
  })

export type TransportVonageJsonldPutSchema = z.infer<typeof TransportVonageJsonldPutSchema>

export const TransportWebhookGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    httpMethodCode: z.string().meta({ description: 'The HTTP request method that must be used.' }),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    mustBeEncryptedValue: z
      .string()
      .max(1000)
      .nullable()
      .meta({
        description:
          'An optional and arbitrary secret value that must be stored in encrypted format, such as an access token. In the webhookUrl and/or webhookHeaders fields, use the special ENCRYPTED_VALUE placeholder (must be uppercase), which we will replace with the decrypted secret value when using the transport.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
  })
  .meta({
    description:
      'The TransportWebhook resource is a collection of transports that carry dispatched alerts to any external webhook destination.',
    deprecated: false,
  })

export type TransportWebhookGetSchema = z.infer<typeof TransportWebhookGetSchema>

export const TransportWebhookPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    httpMethodCode: z.string().meta({ description: 'The HTTP request method that must be used.' }),
    mustBeEncryptedValue: z
      .string()
      .max(1000)
      .nullable()
      .meta({
        description:
          'An optional and arbitrary secret value that must be stored in encrypted format, such as an access token. In the webhookUrl and/or webhookHeaders fields, use the special ENCRYPTED_VALUE placeholder (must be uppercase), which we will replace with the decrypted secret value when using the transport.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The TransportWebhook resource is a collection of transports that carry dispatched alerts to any external webhook destination.',
    deprecated: false,
  })

export type TransportWebhookPostSchema = z.infer<typeof TransportWebhookPostSchema>

export const TransportWebhookPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    httpMethodCode: z.string().meta({ description: 'The HTTP request method that must be used.' }),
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
  })
  .meta({
    description:
      'The TransportWebhook resource is a collection of transports that carry dispatched alerts to any external webhook destination.',
    deprecated: false,
  })

export type TransportWebhookPutSchema = z.infer<typeof TransportWebhookPutSchema>

export const TransportWebhookJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    httpMethodCode: z.string().meta({ description: 'The HTTP request method that must be used.' }),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    mustBeEncryptedValue: z
      .string()
      .max(1000)
      .nullable()
      .meta({
        description:
          'An optional and arbitrary secret value that must be stored in encrypted format, such as an access token. In the webhookUrl and/or webhookHeaders fields, use the special ENCRYPTED_VALUE placeholder (must be uppercase), which we will replace with the decrypted secret value when using the transport.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
  })
  .meta({
    description:
      'The TransportWebhook resource is a collection of transports that carry dispatched alerts to any external webhook destination.',
    deprecated: false,
  })

export type TransportWebhookJsonldGetSchema = z.infer<typeof TransportWebhookJsonldGetSchema>

export const TransportWebhookJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    httpMethodCode: z.string().meta({ description: 'The HTTP request method that must be used.' }),
    mustBeEncryptedValue: z
      .string()
      .max(1000)
      .nullable()
      .meta({
        description:
          'An optional and arbitrary secret value that must be stored in encrypted format, such as an access token. In the webhookUrl and/or webhookHeaders fields, use the special ENCRYPTED_VALUE placeholder (must be uppercase), which we will replace with the decrypted secret value when using the transport.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The TransportWebhook resource is a collection of transports that carry dispatched alerts to any external webhook destination.',
    deprecated: false,
  })

export type TransportWebhookJsonldPostSchema = z.infer<typeof TransportWebhookJsonldPostSchema>

export const TransportWebhookJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    httpMethodCode: z.string().meta({ description: 'The HTTP request method that must be used.' }),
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
  })
  .meta({
    description:
      'The TransportWebhook resource is a collection of transports that carry dispatched alerts to any external webhook destination.',
    deprecated: false,
  })

export type TransportWebhookJsonldPutSchema = z.infer<typeof TransportWebhookJsonldPutSchema>

export const TransportYunpianGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
      .meta({ description: 'The API key for the Yunpian service. Stored in encrypted format.' }),
  })
  .meta({
    description:
      'The TransportYunpian resource is a collection of transports that carry dispatched alerts to the external Yunpian service.',
    deprecated: false,
  })

export type TransportYunpianGetSchema = z.infer<typeof TransportYunpianGetSchema>

export const TransportYunpianPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
    yunpianApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the Yunpian service. Stored in encrypted format.' }),
  })
  .meta({
    description:
      'The TransportYunpian resource is a collection of transports that carry dispatched alerts to the external Yunpian service.',
    deprecated: false,
  })

export type TransportYunpianPostSchema = z.infer<typeof TransportYunpianPostSchema>

export const TransportYunpianPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The API key for the Yunpian service. Stored in encrypted format.' }),
  })
  .meta({
    description:
      'The TransportYunpian resource is a collection of transports that carry dispatched alerts to the external Yunpian service.',
    deprecated: false,
  })

export type TransportYunpianPutSchema = z.infer<typeof TransportYunpianPutSchema>

export const TransportYunpianJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
      .meta({ description: 'The API key for the Yunpian service. Stored in encrypted format.' }),
  })
  .meta({
    description:
      'The TransportYunpian resource is a collection of transports that carry dispatched alerts to the external Yunpian service.',
    deprecated: false,
  })

export type TransportYunpianJsonldGetSchema = z.infer<typeof TransportYunpianJsonldGetSchema>

export const TransportYunpianJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    transportName: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The name of the transport.' }),
    yunpianApiKey: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'The API key for the Yunpian service. Stored in encrypted format.' }),
  })
  .meta({
    description:
      'The TransportYunpian resource is a collection of transports that carry dispatched alerts to the external Yunpian service.',
    deprecated: false,
  })

export type TransportYunpianJsonldPostSchema = z.infer<typeof TransportYunpianJsonldPostSchema>

export const TransportYunpianJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
      .meta({ description: 'The API key for the Yunpian service. Stored in encrypted format.' }),
  })
  .meta({
    description:
      'The TransportYunpian resource is a collection of transports that carry dispatched alerts to the external Yunpian service.',
    deprecated: false,
  })

export type TransportYunpianJsonldPutSchema = z.infer<typeof TransportYunpianJsonldPutSchema>

export const TransportZendeskGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
  })
  .meta({
    description:
      'The TransportZendesk resource is a collection of transports that carry dispatched alerts to the external Zendesk service.',
    deprecated: false,
  })

export type TransportZendeskGetSchema = z.infer<typeof TransportZendeskGetSchema>

export const TransportZendeskPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The TransportZendesk resource is a collection of transports that carry dispatched alerts to the external Zendesk service.',
    deprecated: false,
  })

export type TransportZendeskPostSchema = z.infer<typeof TransportZendeskPostSchema>

export const TransportZendeskPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportZendesk resource is a collection of transports that carry dispatched alerts to the external Zendesk service.',
    deprecated: false,
  })

export type TransportZendeskPutSchema = z.infer<typeof TransportZendeskPutSchema>

export const TransportZendeskJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
  })
  .meta({
    description:
      'The TransportZendesk resource is a collection of transports that carry dispatched alerts to the external Zendesk service.',
    deprecated: false,
  })

export type TransportZendeskJsonldGetSchema = z.infer<typeof TransportZendeskJsonldGetSchema>

export const TransportZendeskJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The TransportZendesk resource is a collection of transports that carry dispatched alerts to the external Zendesk service.',
    deprecated: false,
  })

export type TransportZendeskJsonldPostSchema = z.infer<typeof TransportZendeskJsonldPostSchema>

export const TransportZendeskJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportZendesk resource is a collection of transports that carry dispatched alerts to the external Zendesk service.',
    deprecated: false,
  })

export type TransportZendeskJsonldPutSchema = z.infer<typeof TransportZendeskJsonldPutSchema>

export const TransportZulipGetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
  })
  .meta({
    description:
      'The TransportZulip resource is a collection of transports that carry dispatched alerts to the external Zulip service.',
    deprecated: false,
  })

export type TransportZulipGetSchema = z.infer<typeof TransportZulipGetSchema>

export const TransportZulipPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The TransportZulip resource is a collection of transports that carry dispatched alerts to the external Zulip service.',
    deprecated: false,
  })

export type TransportZulipPostSchema = z.infer<typeof TransportZulipPostSchema>

export const TransportZulipPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportZulip resource is a collection of transports that carry dispatched alerts to the external Zulip service.',
    deprecated: false,
  })

export type TransportZulipPutSchema = z.infer<typeof TransportZulipPutSchema>

export const TransportZulipJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      })
      .exactOptional(),
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.', readOnly: true })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    resourceOwner: z
      .string()
      .nullable()
      .meta({ description: 'The name of the person who owns this resource.' })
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
  })
  .meta({
    description:
      'The TransportZulip resource is a collection of transports that carry dispatched alerts to the external Zulip service.',
    deprecated: false,
  })

export type TransportZulipJsonldGetSchema = z.infer<typeof TransportZulipJsonldGetSchema>

export const TransportZulipJsonldPostSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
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
  })
  .meta({
    description:
      'The TransportZulip resource is a collection of transports that carry dispatched alerts to the external Zulip service.',
    deprecated: false,
  })

export type TransportZulipJsonldPostSchema = z.infer<typeof TransportZulipJsonldPostSchema>

export const TransportZulipJsonldPutSchema = z
  .object({
    dataSegmentCode: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description: 'User-provided string on which to segment and filter data. Max 50 characters.',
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
  })
  .meta({
    description:
      'The TransportZulip resource is a collection of transports that carry dispatched alerts to the external Zulip service.',
    deprecated: false,
  })

export type TransportZulipJsonldPutSchema = z.infer<typeof TransportZulipJsonldPutSchema>

export const UserAccountGetSchema = z
  .object({
    accountLevelCode: z
      .string()
      .meta({ description: 'The account level of the user.' })
      .exactOptional(),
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
    email: z
      .string()
      .nullable()
      .meta({ description: 'The email address of the user.' })
      .exactOptional(),
    firstName: z.string().meta({ description: 'The first name of the user.' }).exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.' })
      .exactOptional(),
    isDelinquent: z
      .boolean()
      .meta({ description: 'Whether the user account has overdue payments.' })
      .exactOptional(),
    lastName: z
      .string()
      .nullable()
      .meta({ description: 'The last name of the user.' })
      .exactOptional(),
    timezoneCode: z.string().meta({ description: 'The timezone of the user.' }).exactOptional(),
  })
  .meta({
    description:
      'The UserAccount resource contains basic information regarding the authenticated user account.',
    deprecated: false,
  })

export type UserAccountGetSchema = z.infer<typeof UserAccountGetSchema>

export const UserAccountPutSchema = z
  .object({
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
  })
  .meta({
    description:
      'The UserAccount resource contains basic information regarding the authenticated user account.',
    deprecated: false,
  })

export type UserAccountPutSchema = z.infer<typeof UserAccountPutSchema>

export const UserAccountJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    accountLevelCode: z
      .string()
      .meta({ description: 'The account level of the user.' })
      .exactOptional(),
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
    email: z
      .string()
      .nullable()
      .meta({ description: 'The email address of the user.' })
      .exactOptional(),
    firstName: z.string().meta({ description: 'The first name of the user.' }).exactOptional(),
    id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier of the resource instance.' })
      .exactOptional(),
    isDelinquent: z
      .boolean()
      .meta({ description: 'Whether the user account has overdue payments.' })
      .exactOptional(),
    lastName: z
      .string()
      .nullable()
      .meta({ description: 'The last name of the user.' })
      .exactOptional(),
    timezoneCode: z.string().meta({ description: 'The timezone of the user.' }).exactOptional(),
  })
  .meta({
    description:
      'The UserAccount resource contains basic information regarding the authenticated user account.',
    deprecated: false,
  })

export type UserAccountJsonldGetSchema = z.infer<typeof UserAccountJsonldGetSchema>

export const UserAccountJsonldPutSchema = z
  .object({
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
  })
  .meta({
    description:
      'The UserAccount resource contains basic information regarding the authenticated user account.',
    deprecated: false,
  })

export type UserAccountJsonldPutSchema = z.infer<typeof UserAccountJsonldPutSchema>

export const UserAccountLevelCodeGetSchema = z
  .object({
    codeName: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({
    description:
      'The UserAccountLevelCode resource is a set of codes that describes the different levels that can be assigned to user accounts.',
    deprecated: false,
  })

export type UserAccountLevelCodeGetSchema = z.infer<typeof UserAccountLevelCodeGetSchema>

export const UserAccountLevelCodeJsonldGetSchema = z
  .object({
    '@context': z
      .xor([
        z.string(),
        z.looseObject({
          '@vocab': z.string(),
          hydra: z.literal('http://www.w3.org/ns/hydra/core#'),
        }),
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    '@id': z.string().meta({ readOnly: true }).exactOptional(),
    '@type': z.string().meta({ readOnly: true }).exactOptional(),
    codeName: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({
    description:
      'The UserAccountLevelCode resource is a set of codes that describes the different levels that can be assigned to user accounts.',
    deprecated: false,
  })

export type UserAccountLevelCodeJsonldGetSchema = z.infer<
  typeof UserAccountLevelCodeJsonldGetSchema
>
