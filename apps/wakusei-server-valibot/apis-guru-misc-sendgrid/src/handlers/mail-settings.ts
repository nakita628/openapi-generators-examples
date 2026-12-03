import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  MailSettingsAddressWhitelabelSchema,
  MailSettingsBouncePurgeSchema,
  MailSettingsFooterSchema,
  MailSettingsForwardBounceSchema,
  MailSettingsForwardSpamSchema,
  MailSettingsTemplateSchema,
} from '../components'

export const getMailSettings = os
  .route({
    method: 'GET',
    path: '/mail_settings',
    tags: ['Settings - Mail'],
    summary: 'Retrieve all mail settings',
    description:
      '**This endpoint allows you to retrieve a list of all mail settings.**\n\nEach setting will be returned with an `enabled` status set to `true` or `false` and a short description that explains what the setting does.',
  })
  .input(
    v.object({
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
    }),
  )
  .output(
    v.object({
      result: v.pipe(
        v.array(
          v.object({
            description: v.pipe(v.string(), v.description('A description of the mail setting.')),
            enabled: v.pipe(
              v.boolean(),
              v.description('Indicates if this mail setting is currently enabled.'),
            ),
            name: v.pipe(v.string(), v.description('The name of the mail setting.')),
            title: v.pipe(v.string(), v.description('The title of the mail setting.')),
          }),
        ),
        v.description('The list of all mail settings.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMailSettingsAddressWhitelist = os
  .route({
    method: 'GET',
    path: '/mail_settings/address_whitelist',
    tags: ['Settings - Mail'],
    summary: 'Retrieve address whitelist mail settings',
    description:
      '**This endpoint allows you to retrieve your current email address whitelist settings.**\n\nThe Address Whitelist setting allows you to specify email addresses or domains for which mail should never be suppressed.\n\nFor example, if you own the domain `example.com`, and one or more of your recipients use `email@example.com` addresses, placing `example.com` in the address whitelist setting instructs Twilio SendGrid to ignore all bounces, blocks, and unsubscribes logged for that domain. In other words, all bounces, blocks, and unsubscribes will still be sent to `example.com` as if they were sent under normal sending conditions.',
  })
  .output(MailSettingsAddressWhitelabelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMailSettingsAddressWhitelist = os
  .route({
    method: 'PATCH',
    path: '/mail_settings/address_whitelist',
    tags: ['Settings - Mail'],
    summary: 'Update address whitelist mail settings',
    description:
      "**This endpoint allows you to update your current email address whitelist settings.**\n\nYou can select whether or not this setting should be enabled by assigning the `enabled` field a `true` or `false` value.\n\nPassing only the `enabled` field to this endpoint will not alter your current `list` of whitelist entries. However, any modifications to your `list` of entries will overwrite the entire list. For this reason, you must included all existing entries you wish to retain in your `list` in addition to any new entries you intend to add. To remove one or more `list` entries, pass a `list` with only the entries you wish to retain.\n\nYou should not add generic domains such as `gmail.com` or `yahoo.com`  in your `list` because your emails will not honor recipients' unsubscribes. This may cause a legal violation of [CAN-SPAM](https://sendgrid.com/docs/glossary/can-spam/) and could damage your sending reputation.\n\nThe Address Whitelist setting allows you to specify email addresses or domains for which mail should never be suppressed.\n\nFor example, if you own the domain `example.com`, and one or more of your recipients use `email@example.com` addresses, placing `example.com` in the address whitelist setting instructs Twilio SendGrid to ignore all bounces, blocks, and unsubscribes logged for that domain. In other words, all bounces, blocks, and unsubscribes will still be sent to `example.com` as if they were sent under normal sending conditions.",
  })
  .input(
    v.pipe(
      v.partial(
        v.object({
          enabled: v.pipe(
            v.boolean(),
            v.description('Indicates if your email address whitelist is enabled.'),
          ),
          list: v.pipe(
            v.array(v.string()),
            v.description(
              'Either a single email address that you want whitelisted or a domain, for which all email addresses belonging to this domain will be whitelisted.',
            ),
          ),
        }),
      ),
      v.metadata({ examples: [{ enabled: true, list: ['email1@example.com', 'example.com'] }] }),
    ),
  )
  .output(MailSettingsAddressWhitelabelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMailSettingsBouncePurge = os
  .route({
    method: 'GET',
    path: '/mail_settings/bounce_purge',
    tags: ['Settings - Mail'],
    summary: 'Retrieve bounce purge mail settings',
    description:
      "**This endpoint allows you to retrieve your current bounce and purge settings.**\n\nThe Bounce Perge setting allows you to set a schedule that Twilio SendGrid will use to automatically delete contacts from your soft and hard bounce suppression lists.\n\nA hard bounce occurs when an email message has been returned to the sender because the recipient's address is invalid. A hard bounce might occur because the domain name doesn't exist or because the recipient is unknown.\n\nA soft bounce occurs when an email message reaches the recipient's mail server but is bounced back undelivered before it actually reaches the recipient. A soft bounce might occur because the recipient's inbox is full.\n\nYou can also manage this setting in the [Mail Settings section of the Twilio SendGrid App](https://app.sendgrid.com/settings/mail_settings). You can manage your bounces manually using the [Bounces API](https://sendgrid.api-docs.io/v3.0/bounces-api) or the [Bounces menu in the Twilio SendGrid App](https://app.sendgrid.com/suppressions/bounces).",
  })
  .output(MailSettingsBouncePurgeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMailSettingsBouncePurge = os
  .route({
    method: 'PATCH',
    path: '/mail_settings/bounce_purge',
    tags: ['Settings - Mail'],
    summary: 'Update bounce purge mail settings',
    description:
      "**This endpoint allows you to update your current bounce and purge settings.**\n\nThe Bounce Perge setting allows you to set a schedule that Twilio SendGrid will use to automatically delete contacts from your soft and hard bounce suppression lists. The schedule is set in full days by assigning the number of days, an integer, to the `soft_bounces` and/or `hard_bounces` fields.\n\nA hard bounce occurs when an email message has been returned to the sender because the recipient's address is invalid. A hard bounce might occur because the domain name doesn't exist or because the recipient is unknown.\n\nA soft bounce occurs when an email message reaches the recipient's mail server but is bounced back undelivered before it actually reaches the recipient. A soft bounce might occur because the recipient's inbox is full.\n\nYou can also manage this setting in the [Mail Settings section of the Twilio SendGrid App](https://app.sendgrid.com/settings/mail_settings). You can manage your bounces manually using the [Bounces API](https://sendgrid.api-docs.io/v3.0/bounces-api) or the [Bounces menu in the Twilio SendGrid App](https://app.sendgrid.com/suppressions/bounces).",
  })
  .input(MailSettingsBouncePurgeSchema)
  .output(MailSettingsBouncePurgeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMailSettingsFooter = os
  .route({
    method: 'GET',
    path: '/mail_settings/footer',
    tags: ['Settings - Mail'],
    summary: 'Retrieve footer mail settings',
    description:
      '**This endpoint allows you to retrieve your current Footer mail settings.**\n\nThe Footer setting will insert a custom footer at the bottom of your text and HTML email message bodies.\n\nYou can insert your HTML or plain text directly using the "Update footer mail settings" endpoint, or you can create the footer using the [Mail Settings menu in the Twilio SendGrid App](https://app.sendgrid.com/settings/mail_settings).',
  })
  .output(MailSettingsFooterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMailSettingsFooter = os
  .route({
    method: 'PATCH',
    path: '/mail_settings/footer',
    tags: ['Settings - Mail'],
    summary: 'Update footer mail settings',
    description:
      '**This endpoint allows you to update your current Footer mail settings.**\n\nThe Footer setting will insert a custom footer at the bottom of your text and HTML email message bodies.\n\nYou can insert your HTML or plain text directly using this endpoint, or you can create the footer using the [Mail Settings menu in the Twilio SendGrid App](https://app.sendgrid.com/settings/mail_settings).',
  })
  .input(MailSettingsFooterSchema)
  .output(MailSettingsFooterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMailSettingsForwardBounce = os
  .route({
    method: 'GET',
    path: '/mail_settings/forward_bounce',
    tags: ['Settings - Mail'],
    summary: 'Retrieve forward bounce mail settings',
    description:
      '**This endpoint allows you to retrieve your current bounce forwarding mail settings.**\n\nEnabling the Forward Bounce setting allows you to specify `email` addresses to which bounce reports will be forwarded. This endpoint returns the email address you have set to receive forwarded bounces and an `enabled` status indicating if the setting is active.',
  })
  .output(MailSettingsForwardBounceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMailSettingsForwardBounce = os
  .route({
    method: 'PATCH',
    path: '/mail_settings/forward_bounce',
    tags: ['Settings - Mail'],
    summary: 'Update forward bounce mail settings',
    description:
      '**This endpoint allows you to update your current bounce forwarding mail settings.**\n\nEnabling the Forward Bounce setting allows you to specify an `email` address to which bounce reports will be forwarded.\n\nYou can also configure the Forward Spam mail settings in the [Mail Settings section of the Twilio SendGrid App](https://app.sendgrid.com/settings/mail_settings).',
  })
  .input(MailSettingsForwardBounceSchema)
  .output(MailSettingsForwardBounceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMailSettingsForwardSpam = os
  .route({
    method: 'GET',
    path: '/mail_settings/forward_spam',
    tags: ['Settings - Mail'],
    summary: 'Retrieve forward spam mail settings',
    description:
      '**This endpoint allows you to retrieve your current Forward Spam mail settings.**\n\nEnabling the Forward Spam setting allows you to specify `email` addresses to which spam reports will be forwarded. This endpoint returns any email address(es) you have set to receive forwarded spam and an `enabled` status indicating if the setting is active.',
  })
  .output(MailSettingsForwardSpamSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMailSettingsForwardSpam = os
  .route({
    method: 'PATCH',
    path: '/mail_settings/forward_spam',
    tags: ['Settings - Mail'],
    summary: 'Update forward spam mail settings',
    description:
      '**This endpoint allows you to update your current Forward Spam mail settings.**\n\nEnabling the Forward Spam setting allows you to specify `email` addresses to which spam reports will be forwarded. You can set multiple addresses by passing this endpoint a comma separated list of emails in a single string.\n\n```\n{\n  "email": "address1@example.com, address2@exapmle.com",\n  "enabled": true\n}\n```\n\nThe Forward Spam setting may also be used to receive emails sent to `abuse@` and `postmaster@` role addresses if you have authenticated your domain.\n\nFor example, if you authenticated `example.com` as your root domain and set a custom return path of `sub` for that domain, you could turn on Forward Spam, and any emails sent to `abuse@sub.example.com` or `postmaster@sub.example.com` would be forwarded to the email address you entered in the `email` field.\n\nYou can authenticate your domain using the "Authenticate a domain" endpoint or in the [Sender Authentication section of the Twilio SendGrid App](https://app.sendgrid.com/settings/sender_auth). You can also configure the Forward Spam mail settings in the [Mail Settings section of the Twilio SendGrid App](https://app.sendgrid.com/settings/mail_settings).',
  })
  .input(MailSettingsForwardSpamSchema)
  .output(MailSettingsForwardSpamSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMailSettingsTemplate = os
  .route({
    method: 'GET',
    path: '/mail_settings/template',
    tags: ['Settings - Mail'],
    summary: 'Retrieve legacy template mail settings',
    description:
      '**This endpoint allows you to retrieve your current legacy email template settings.**\n\nThis setting refers to our original email templates. We currently support more fully featured [Dynamic Transactional Templates](https://sendgrid.com/docs/ui/sending-email/how-to-send-an-email-with-dynamic-transactional-templates/).\n\nThe legacy email template setting wraps an HTML template around your email content. This can be useful for sending out marketing email and/or other HTML formatted messages. For instructions on using legacy templates, see how to ["Create and Edit Legacy Transactional Templates](https://sendgrid.com/docs/ui/sending-email/create-and-edit-legacy-transactional-templates/). For help migrating to our current template system, see ["Migrating from Legacy Templates"](https://sendgrid.com/docs/ui/sending-email/migrating-from-legacy-templates/).',
  })
  .output(MailSettingsTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMailSettingsTemplate = os
  .route({
    method: 'PATCH',
    path: '/mail_settings/template',
    tags: ['Settings - Mail'],
    summary: 'Update template mail settings',
    description:
      '**This endpoint allows you to update your current legacy email template settings.**\n\nThis setting refers to our original email templates. We currently support more fully featured [Dynamic Transactional Templates](https://sendgrid.com/docs/ui/sending-email/how-to-send-an-email-with-dynamic-transactional-templates/).\n\nThe legacy email template setting wraps an HTML template around your email content. This can be useful for sending out marketing email and/or other HTML formatted messages. For instructions on using legacy templates, see how to ["Create and Edit Legacy Transactional Templates](https://sendgrid.com/docs/ui/sending-email/create-and-edit-legacy-transactional-templates/). For help migrating to our current template system, see ["Migrating from Legacy Templates"](https://sendgrid.com/docs/ui/sending-email/migrating-from-legacy-templates/).',
  })
  .input(
    v.pipe(
      v.partial(
        v.object({
          enabled: v.pipe(
            v.boolean(),
            v.description(
              'Indicates if you want to enable the legacy email template mail setting.',
            ),
          ),
          html_content: v.pipe(
            v.string(),
            v.description('The new HTML content for your legacy email template.'),
          ),
        }),
      ),
      v.metadata({ examples: [{ enabled: true, html_content: '<% body %>' }] }),
    ),
  )
  .output(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Indicates if the legacy email template mail setting is enabled.'),
      ),
      html_content: v.pipe(
        v.string(),
        v.description('The HTML content of your legacy email template.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
