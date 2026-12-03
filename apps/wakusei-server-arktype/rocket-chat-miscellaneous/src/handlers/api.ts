import { os } from '@orpc/server'
import { type } from 'arktype'
import { ContactSchema } from '../components'

export const getApiV1EmailInboxList = os
  .route({
    method: 'GET',
    path: '/api/v1/email-inbox.list',
    tags: ['Email Inbox'],
    summary: 'List Email Inbox',
    description:
      'Gets Omnichannel email inbox list.\n\nPermissions required:- `manage-email-inbox`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n|3.11.0-rc.0         | Added       |',
  })
  .input(
    type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'emailInboxes?': type(
        type({
          '_id?': 'string',
          'active?': 'boolean',
          'name?': 'string',
          'email?': 'string',
          'description?': 'string',
          'senderInfo?': 'string',
          'department?': 'string',
          'smtp?': type({
            'server?': 'string',
            'port?': 'number.integer',
            'username?': 'string',
            'password?': 'string',
            'secure?': 'boolean',
          }),
          'imap?': type({
            'server?': 'string',
            'port?': 'number.integer',
            'username?': 'string',
            'password?': 'string',
            'secure?': 'boolean',
          }),
          '_createdAt?': 'string',
          '_updatedAt?': 'string',
          '_createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1EmailInbox = os
  .route({
    method: 'POST',
    path: '/api/v1/email-inbox',
    tags: ['Email Inbox'],
    summary: 'Set Email Inbox',
    description:
      'Configure the Omnichannel email inbox for your server.\n\nPermissions required:- `manage-email-inbox`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.11.0-rc.0         | Added       |',
  })
  .input(
    type({
      '_id?': type('string').describe('Email Id'),
      name: type('string').describe('The name you wish to set for your email.'),
      email: type('string').describe('The email to be used'),
      active: type('boolean').describe('Set whether or not the email is active.'),
      'description?': type('string').describe('The description for this entry.'),
      'senderInfo?': type('string').describe('Sender info to be attached on outgoing emails.'),
      'department?': type('string').describe(
        'The department to which the email will be available.',
      ),
      smtp: type({
        'password?': 'string',
        'port?': 'number.integer',
        'secure?': 'boolean',
        'server?': 'string',
        'username?': 'string',
      }).describe('An object with your SMTP credentials to be used for outgoing emails.'),
      imap: type({
        'password?': 'string',
        'port?': 'number.integer',
        'secure?': 'boolean',
        'server?': 'string',
        'username?': 'string',
      }).describe('An object having your IMAP credentials to be used for incomming emails.'),
    }),
  )
  .output(type({ '_id?': 'string', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1EmailInboxId = os
  .route({
    method: 'GET',
    path: '/api/v1/email-inbox/{_id}',
    tags: ['Email Inbox'],
    summary: 'Get Email Inbox by ID',
    description:
      'Gets Omnichannel email inbox by ID.\n\nPermissions required: `manage-email-inbox`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|5.3.0       | Not Found Error Added       |\n|3.11.0-rc.0         | Added       |',
  })
  .input(type({ _id: type('string') }))
  .output(
    type({
      '_id?': 'string',
      'active?': 'boolean',
      'name?': 'string',
      'email?': 'string',
      'description?': 'string',
      'senderInfo?': 'string',
      'department?': 'string',
      'smtp?': type({
        'server?': 'string',
        'port?': 'number.integer',
        'username?': 'string',
        'password?': 'string',
        'secure?': 'boolean',
      }),
      'imap?': type({
        'server?': 'string',
        'port?': 'number.integer',
        'username?': 'string',
        'password?': 'string',
        'secure?': 'boolean',
      }),
      '_createdAt?': 'string',
      '_updatedAt?': 'string',
      '_createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1EmailInboxId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/email-inbox/{_id}',
    tags: ['Email Inbox'],
    summary: 'Delete Email Inbox by ID',
    description:
      'Delete Omnichannel email inbox using ID.\n\nPermissions required: `manage-email-inbox`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.11.0-rc.0         | Added       |',
  })
  .input(type({ _id: type('string') }))
  .output(type({ '_id?': 'string', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1EmailInboxSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/email-inbox.search',
    tags: ['Email Inbox'],
    summary: 'Search Email Inbox',
    description:
      'Searches Omnichannel email inbox by email address.\n\nPermissions required: `manage-email-inbox`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.11.0-rc.0         | Added       |',
  })
  .input(type({ email: type('string') }))
  .output(
    type({
      'emailInbox?': type({
        '_id?': 'string',
        'active?': 'boolean',
        'name?': 'string',
        'email?': 'string',
        'description?': 'string',
        'senderInfo?': 'string',
        'department?': 'string',
        'smtp?': type({
          'server?': 'string',
          'port?': 'number.integer',
          'username?': 'string',
          'password?': 'string',
          'secure?': 'boolean',
        }),
        'imap?': type({
          'server?': 'string',
          'port?': 'number.integer',
          'username?': 'string',
          'password?': 'string',
          'secure?': 'boolean',
        }),
        '_createdAt?': 'string',
        '_updatedAt?': 'string',
        '_createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1EmailInboxSendTestId = os
  .route({
    method: 'POST',
    path: '/api/v1/email-inbox.send-test/{_id}',
    tags: ['Email Inbox'],
    summary: 'Send Test Email',
    description:
      "Send a test email from an Omnichannel email inbox to check its configuration. The workspace sends the email through the inbox's SMTP server to the verified email address of the authenticated user.\n\nThe authenticated user must have a verified email address.\n\nA successful response means the workspace queued the email. It doesn't confirm that the email was delivered.\n\nPermission required: `manage-email-inbox`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.11.0         | Added       |",
  })
  .input(type({ _id: type('string') }))
  .output(type({ '_id?': 'string', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ShieldSvg = os
  .route({
    method: 'GET',
    path: '/api/v1/shield.svg',
    summary: 'Shield SVG',
    description:
      'A simple method, requires no authentication, that returns the shield svg(badge) to add in your website. It must have `API_Enable_Shields` enabled.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.55.0        | Added       |',
  })
  .input(
    type({
      'type?': type('string'),
      'icon?': type('string'),
      channel: type('string'),
      name: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Spotlight = os
  .route({
    method: 'GET',
    path: '/api/v1/spotlight',
    summary: 'Spotlight',
    description:
      "Searches for users or rooms that are visible to the user. It will only return rooms that user didn't join yet.\n\nIf the  <a href=\"https://docs.rocket.chat/docs/accounts\" target=\"_blank\">`Allow Anonymous Read` setting</a> is enabled, anonymous callers can use this endpoint to resolve public channels through the navbar search.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.9.0       | Changed the rate limit to 100 requests every 100 seconds per client IP address. |\n|8.6.0       | Added `usernames`, `type`, and `rid` query parameters, and allowed anonymous read when `Allow Anonymous Read` is enabled. |\n|0.64.0       | Added support to '#' and '@' searches, for channels and users respectively.       |\n|0.61.0      | Added       |",
  })
  .input(
    type({
      query: type('string'),
      'usernames?': type('string'),
      'type?': type('string'),
      'rid?': type('string'),
    }),
  )
  .output(
    type({
      'users?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'username?': 'string',
          'status?': 'string',
          'avatarETag?': 'string',
        }),
      ).array(),
      'rooms?': type(type({})).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SmtpCheck = os
  .route({
    method: 'GET',
    path: '/api/v1/smtp.check',
    summary: 'Check SMTP',
    description:
      'Use this endpoint to verify whether or not SMTP has been configured in the workspace.',
  })
  .output(type({ 'isSMTPConfigured?': 'boolean', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Fingerprint = os
  .route({
    method: 'POST',
    path: '/api/v1/fingerprint',
    summary: 'Update Fingerprint',
    description:
      'Confirms how the workspace deployment should be handled after Rocket.Chat detects a change to its deployment fingerprint.\n\nOn startup, Rocket.Chat generates a deployment fingerprint based on the configured Site_Url and MongoDB connection string. If the generated fingerprint differs from the stored value, Rocket.Chat assumes the workspace may have been duplicated, migrated, or reconfigured.\n\nUse this endpoint to confirm how the deployment should be treated:\n\n- `new-workspace`: Treats the deployment as a new workspace. This clears the existing Rocket.Chat Cloud registration data and related credentials so the workspace can register again as a new instance. Use this option for cloned environments, staging instances created from production backups, or other duplicated deployments.\n\n- `updated-configuration`: Confirms that the deployment is the same workspace and that only its configuration has changed. This preserves the existing Rocket.Chat Cloud registration and is intended for legitimate migrations, infrastructure changes, or Site_Url updates.\n\nAfter processing either option, Rocket.Chat marks the deployment fingerprint as verified and dismisses the fingerprint verification prompt.\n\nPermission required: `manage-cloud`\n  \n### Changelog\n| Version | Description | \n| ------- | ----------- | \n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n| 8.6.0 | Added an authorization check. Callers without the `manage-cloud` permission now receive a `403` error instead of a successful response. |',
  })
  .input(
    type({
      setDeploymentAs: type('string').describe(
        'Specifies how Rocket.Chat should handle a detected deployment fingerprint change. Use `new-workspace` to reset the current workspace registration and register the deployment as a new workspace, or `updated-configuration` to preserve the existing workspace registration and confirm that only the deployment configuration has changed. Either `new-workspace` or `updated-configuration`.',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LicensesInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/licenses.info',
    tags: ['Licenses'],
    summary: 'Get Licenses',
    description:
      'Retrieves a list of all registered licenses and the details in the workspace.\n\nPermission required: `view-privileged-setting`.\n\nThe `licenses.isEnterprise` and `licenses.get` endpoints have been removed from 7.0. Use this endpoint instead.',
  })
  .output(
    type({
      'license?': type({
        'license?': type({
          'version?': 'string',
          'information?': type({
            'id?': 'string',
            'autoRenew?': 'boolean',
            'createdAt?': 'string',
            'visualExpiration?': 'string',
            'notifyAdminsAt?': 'string',
            'notifyUsersAt?': 'string',
            'trial?': 'boolean',
            'cancellable?': 'boolean',
            'offline?': 'boolean',
            'grantedBy?': type({}),
            'grantedTo?': type({}),
            'tags?': type(type({ 'name?': 'string', 'color?': 'string' })).array(),
          }),
          'validation?': type({
            'serverUrls?': type(type({ 'value?': 'string', 'type?': 'string' })).array(),
            'cloudWorkspaceId?': 'string',
            'serverUniqueId?': 'string',
            'validPeriods?': type(
              type({ 'validUntil?': 'string', 'invalidBehavior?': 'string' }),
            ).array(),
            'legalTextAgreement?': type({ 'type?': 'string', 'acceptedVia?': 'string' }),
            'statisticsReport?': type({
              'required?': 'boolean',
              'allowedStaleInDays?': 'number.integer',
            }),
          }),
          'grantedModules?': type(type({ 'module?': 'string' })).array(),
          'limits?': type({
            'guestUsers?': type(type({ 'max?': 'number.integer', 'behavior?': 'string' })).array(),
            'roomsPerGuest?': type(
              type({ 'max?': 'number.integer', 'behavior?': 'string' }),
            ).array(),
            'monthlyActiveContacts?': type(
              type({ 'max?': 'number.integer', 'behavior?': 'string' }),
            ).array(),
          }),
          'cloudMeta?': type({}),
        }),
        'activeModules?': 'string[]',
        'preventedActions?': type({
          'activeUsers?': 'boolean',
          'guestUsers?': 'boolean',
          'roomsPerGuest?': 'boolean',
          'privateApps?': 'boolean',
          'marketplaceApps?': 'boolean',
          'monthlyActiveContacts?': 'boolean',
        }),
        'limits?': type({
          'activeUsers?': type({ 'max?': 'number.integer' }),
          'guestUsers?': type({ 'max?': 'number.integer' }),
          'privateApps?': type({ 'max?': 'number.integer' }),
          'marketplaceApps?': type({ 'max?': 'number.integer' }),
          'monthlyActiveContacts?': type({ 'max?': 'number.integer' }),
        }),
        'tags?': type(type({ 'name?': 'string', 'color?': 'string' })).array(),
        'trial?': 'boolean',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LicensesAdd = os
  .route({
    method: 'POST',
    path: '/api/v1/licenses.add',
    tags: ['Licenses'],
    summary: 'Add License',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nYou may want to <a href="https://docs.rocket.chat/docs/rocketchat-air-gapped-deployment" target="_blank">deploy your workspace in an air-gapped environment</a>. Since the server has no internet to communicate with the cloud, we provide a license for your subscribed plan that you can apply manually to upgrade your workspace.\n\nPermission required: `edit-privileged-setting`.\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.10.0         | Added       |\n\nA successful response only means the license provided follows the accepted format. Check your <a href="https://docs.rocket.chat/docs/subscription" target="_blank">workspace subscription</a> to confirm if the license is valid and was applied to your workspace. Alternatively, you can check <b><a href="https://developer.rocket.chat/apidocs/get-licenses-1" target="_blank">Get Licenses</a></b> endpoint.',
  })
  .input(type({ 'license?': 'string' }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LicensesValidate = os
  .route({
    method: 'POST',
    path: '/api/v1/licenses.validate',
    tags: ['Licenses'],
    summary: 'Validate License',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nValidates a Rocket.Chat license against the current workspace without applying it. Use this endpoint to preview a license before applying it with the <b><a href="https://developer.rocket.chat/apidocs/add-license" target="_blank">Add License</a></b> endpoint. It accepts both V2 and V3 (JWT) license formats.\n\nA valid license returns a success response. An invalid license returns a failure response with the validation behaviors that rejected it listed in the `reasons` array.\n\nPermission required: `edit-privileged-setting`.\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.7.0         | Added       |',
  })
  .input(type({ license: type('string').describe('The encrypted license string to validate.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LicensesMaxActiveUsers = os
  .route({
    method: 'GET',
    path: '/api/v1/licenses.maxActiveUsers',
    tags: ['Licenses'],
    summary: 'Get Maximum Active User',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieves a list of the maximum active users.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|4.0.0         | Added       |',
  })
  .output(
    type({
      'maxActiveUsers?': 'number.integer',
      'activeUsers?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CommandsGet = os
  .route({
    method: 'GET',
    path: '/api/v1/commands.get',
    tags: ['Commands'],
    summary: 'Get Slash Command',
    description:
      'Get details of a specific slash command.\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.60.2       | Added       |',
  })
  .input(type({ command: type('string') }))
  .output(
    type({
      'command?': type({
        'command?': 'string',
        'params?': 'string',
        'description?': 'string',
        'clientOnly?': 'boolean',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CommandsList = os
  .route({
    method: 'GET',
    path: '/api/v1/commands.list',
    tags: ['Commands'],
    summary: 'List Slash Commands',
    description:
      'Lists all available slash commands.\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n|0.60.2      | Added       |',
  })
  .input(
    type({
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('string'),
    }),
  )
  .output(
    type({
      'commands?': type(type({ 'command?': 'string', 'clientOnly?': 'boolean' })).array(),
      'offset?': 'number.integer',
      'count?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CommandsPreview = os
  .route({
    method: 'GET',
    path: '/api/v1/commands.preview',
    tags: ['Commands'],
    summary: "Get Command's Preview Data",
    description:
      "Fetches the command's preview data or executes the preview item.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |",
  })
  .input(type({ command: type('string'), roomId: type('string'), 'params?': type('string') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CommandsPreview = os
  .route({
    method: 'POST',
    path: '/api/v1/commands.preview',
    tags: ['Commands'],
    summary: "Execute command's preview item",
    description:
      '### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n|3.0.0      | Added `tmid` and `triggerId` fields       |\n|0.65.0      | Added|',
  })
  .input(
    type({
      command: type('string').describe('The name of the command to be executed.'),
      roomId: type('string').describe('The ID of the room.'),
      tmid: type('string').describe('The ID of the thread to run the command.'),
      'params?': type('string').describe(
        'Parameters of the command if required. It is `undefined` by default.',
      ),
      'triggerId?': type('string').describe(
        'The triggerId generated by the client that allows the command to interact with the UI',
      ),
      previewItem: type({
        id: type('string').describe('The ID of the selected preview item'),
        type: type('string').describe('The type of the selected preview item'),
        value: type('string').describe('The value of the selected preview item'),
      }).describe('The data of the preview item to be executed by the command'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CommandsRun = os
  .route({
    method: 'POST',
    path: '/api/v1/commands.run',
    tags: ['Commands'],
    summary: 'Execute a Slash Command',
    description:
      'Execute a slash command in the specified room.\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n|3.0.0      | Added `triggerId` property       |\n|2.0.0      | Added `tmid` property      |\n|0.60.2      | Added        |',
  })
  .input(
    type({
      command: type('string').describe('The name of the command to be executed.'),
      roomId: type('string').describe('The ID of the room.'),
      'params?': type('string').describe(
        'Parameters of the command if required. It is `undefined` by default',
      ),
      'tmid?': type('string').describe('The ID of the thread to run the command.'),
      'triggerId?': type('string').describe(
        'The triggerId generated by the client that allows the command to interact with the UI',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Mailer = os
  .route({
    method: 'POST',
    path: '/api/v1/mailer',
    tags: ['Mailer'],
    summary: 'Send Mailer Endpoint',
    description:
      "Send emails to users from your workspace. Make sure that you have configured the <a href='https://docs.rocket.chat/docs/configure-email' target='_blank'>email settings</a> in the workspace.\n\n| Version      | Description |\n| ---------------- | ------------|\n|5.4.0      | Added      |",
  })
  .input(
    type({
      from: type('string').describe('A valid email address to send mails from.'),
      subject: type('string').describe('The subject of the email.'),
      'body?': type('string').describe(
        "The body of the email. You must use `[unsubscribe]` for the unsubscription link. You may use `[name]`, `[fname]`, `[lname]` for the user's full name, first name or last name, respectively. You may use `[email]` for the user's email.",
      ),
      'dryrun?': type('string').describe(
        'A boolean value. If true, will only send one email to the same address as in the `From` parameter.',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1MailerUnsubscribe = os
  .route({
    method: 'POST',
    path: '/api/v1/mailer.unsubscribe',
    tags: ['Mailer'],
    summary: 'Mailer Unsubscribe Endpoint',
    description:
      'Send emails to users from your workspace.\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|5.4.0         | Added      |',
  })
  .input(
    type({
      _id: type('string').describe('The user id of the user that created the mailer'),
      createdAt: type('string').describe('The time the mailer was created'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CalendarEventsList = os
  .route({
    method: 'GET',
    path: '/api/v1/calendar-events.list',
    tags: ['Calendar Events'],
    summary: 'Get List of Calendar Events',
    description:
      "Use this endpoint to view the list of your calendar events for a specific date.\n\nWhen the <a href='https://docs.rocket.chat/docs/microsoft-exchange-integration' target='_blank'>Microsoft Exchange</a> integration runs in server-to-server mode, it imports your Outlook events with `source` set to `outlook`. The response includes these events only if the workspace license includes the `outlook-calendar` module.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | License-gated Outlook-synced events. Added `source` and `seriesMasterId`. |\n| 6.3.0   | Added |",
  })
  .input(type({ date: type('string') }))
  .output(type({ 'data?': type(type({})).array(), 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CalendarEventsInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/calendar-events.info',
    tags: ['Calendar Events'],
    summary: 'Get Calendar Event Info',
    description:
      "Use this endpoint to get information about a specific calendar event.\n\nIf the event was imported by the <a href='https://docs.rocket.chat/docs/microsoft-exchange-integration' target='_blank'>Microsoft Exchange</a> server-to-server sync (`source` is `outlook`) and the workspace license does not include the `outlook-calendar` module, the endpoint returns a `400` error.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added `source` and `seriesMasterId`. License-gated Outlook-synced events. |\n| 6.3.0   | Added |",
  })
  .input(type({ id: type('string') }))
  .output(
    type({
      'event?': type({
        '_id?': 'string',
        'uid?': 'string',
        'startTime?': 'string',
        'endTime?': 'string',
        'subject?': 'string',
        'description?': 'string',
        'meetingUrl?': 'string | null',
        'reminderMinutesBeforeStart?': 'number.integer',
        'reminderTime?': 'string',
        'notificationSent?': 'boolean',
        '_updatedAt?': 'string',
        'source?': type('string').describe(
          'The integration that owns the event. Set to `outlook` for events imported by the Microsoft Exchange server-to-server sync. Not present on events created in Rocket.Chat or imported by the legacy desktop integration.',
        ),
        'seriesMasterId?': type('string').describe(
          'The external ID of the recurring series that the event belongs to. Set on occurrences of recurring events imported by the Microsoft Exchange server-to-server sync.',
        ),
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CalendarEventsCreate = os
  .route({
    method: 'POST',
    path: '/api/v1/calendar-events.create',
    tags: ['Calendar Events'],
    summary: 'Create Calendar Event',
    description:
      "Create a new calendar event.\n\nWhen the <a href='https://docs.rocket.chat/docs/microsoft-exchange-integration' target='_blank'>Microsoft Exchange</a> integration mode is set to server-to-server, the workspace syncs Outlook events on the server. In that mode, requests that include `externalId` fail with `error-calendar-managed-by-server-sync`. Requests without `externalId` still create a Rocket.Chat event.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added `error-calendar-managed-by-server-sync`. |\n| 7.6.0   | Added `busy` parameter. |\n| 6.3.0   | Added |",
  })
  .input(
    type({
      startTime: type('string').describe('Enter the time at which the event starts.'),
      'endTime?': type('string').describe('Enter the time at which the event ends.'),
      subject: type('string').describe('Enter a subject for the event.'),
      description: type('string').describe('Enter a description for the event.'),
      'reminderMinutesBeforeStart?': type('number.integer').describe(
        'Enter the number of minutes before the event that the reminder should be sent.',
      ),
      'busy?': type('boolean').describe(
        'Enter whether or not you want to set your status as busy.',
      ),
      'externalId?': type('string').describe(
        'If you want to use an external event from another calendar, enter the event ID (eid) of the external calendar event.',
      ),
    }),
  )
  .output(type({ 'id?': 'string', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CalendarEventsUpdate = os
  .route({
    method: 'POST',
    path: '/api/v1/calendar-events.update',
    tags: ['Calendar Events'],
    summary: 'Update Calendar Event',
    description:
      "Update an existing calendar event.\n\nYou can't update events imported by the <a href='https://docs.rocket.chat/docs/microsoft-exchange-integration' target='_blank'>Microsoft Exchange</a> server-to-server sync (`source` is `outlook`). The request fails with `error-calendar-event-owned-by-outlook-sync`. Change these events in Outlook instead.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added `error-calendar-event-owned-by-outlook-sync`. |\n| 7.6.0   | Added `busy` parameter. |\n| 6.3.0   | Added |",
  })
  .input(
    type({
      eventId: type('string').describe('Enter the event ID that you want to update.'),
      startTime: type('string').describe('Enter the time at which the event starts.'),
      'endTime?': type('string').describe('Enter the time at which the event ends.'),
      subject: type('string').describe('Enter a subject for the event.'),
      description: type('string').describe('Enter a description for the event.'),
      'reminderMinutesBeforeStart?': type('number.integer').describe(
        'Enter the number of minutes before the event that the reminder should be sent.',
      ),
      'busy?': type('boolean').describe(
        'Enter whether or not you want to set your status as busy.',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CalendarEventsDelete = os
  .route({
    method: 'POST',
    path: '/api/v1/calendar-events.delete',
    tags: ['Calendar Events'],
    summary: 'Delete Calendar Event',
    description:
      "Delete a specific calendar event.\n\nYou can't delete events imported by the <a href='https://docs.rocket.chat/docs/microsoft-exchange-integration' target='_blank'>Microsoft Exchange</a> server-to-server sync (`source` is `outlook`). The request fails with `error-calendar-event-owned-by-outlook-sync`. Delete these events in Outlook instead.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added `error-calendar-event-owned-by-outlook-sync`. |\n| 6.3.0   | Added |",
  })
  .input(type({ eventId: type('string').describe('Enter the event ID that you want to delete.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CalendarEventsImport = os
  .route({
    method: 'POST',
    path: '/api/v1/calendar-events.import',
    tags: ['Calendar Events'],
    summary: 'Import Calendar Event',
    description:
      "Use this endpoint to import an exteral calendar event.\n\nWhen the <a href='https://docs.rocket.chat/docs/microsoft-exchange-integration' target='_blank'>Microsoft Exchange</a> integration mode is set to server-to-server, the workspace syncs Outlook events on the server and this endpoint fails with `error-calendar-managed-by-server-sync`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added `error-calendar-managed-by-server-sync`. |\n| 7.6.0   | Added `busy` parameter. |\n| 6.3.0   | Added |",
  })
  .input(
    type({
      externalId: type('string').describe(
        'Enter the event ID (eid) of the external calendar event.',
      ),
      startTime: type('string').describe('Enter the time at which the event begins.'),
      'endTime?': type('string').describe('Enter the time at which the event ends.'),
      subject: type('string').describe('Enter the event subject.'),
      description: type('string').describe('Enter the event description.'),
      'reminderMinutesBeforeStart?': type('number.integer').describe(
        'Enter the number of minutes before the event that the reminder must be sent.',
      ),
      'busy?': type('boolean').describe(
        'Enter whether or not you want to set your status as busy.',
      ),
    }),
  )
  .output(type({ 'id?': 'string', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ExchangeTestConnection = os
  .route({
    method: 'POST',
    path: '/api/v1/exchange.testConnection',
    tags: ['Exchange'],
    summary: 'Test Exchange Connection',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nTest whether Rocket.Chat can connect to Microsoft Exchange with the workspace <a href=\'https://docs.rocket.chat/docs/microsoft-exchange-integration\' target=\'_blank\'>Microsoft Exchange</a> server-to-server settings.\n\nRequires the `outlook-calendar` license module and the `test-admin-options` permission. Server-to-server sync must be enabled (`Outlook_Calendar_Enabled` on and Integration mode set to server-to-server).\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
  })
  .output(
    type({
      'provider?': type('string').describe(
        'The configured Exchange sync provider. Either `ews` or `graph`.',
      ),
      'message?': 'string',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ExchangeSyncMyCalendar = os
  .route({
    method: 'POST',
    path: '/api/v1/exchange.syncMyCalendar',
    tags: ['Exchange'],
    summary: 'Sync My Exchange Calendar',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nSync the authenticated user\'s Outlook calendar into Rocket.Chat through the <a href=\'https://docs.rocket.chat/docs/microsoft-exchange-integration\' target=\'_blank\'>Microsoft Exchange</a> server-to-server integration.\n\nRequires the `outlook-calendar` license module. Server-to-server sync must be enabled. Rate limited to 5 requests per minute per user.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
  })
  .output(
    type({
      'upserted?': 'number.integer',
      'modified?': 'number.integer',
      'deleted?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ExchangeSyncMyContacts = os
  .route({
    method: 'POST',
    path: '/api/v1/exchange.syncMyContacts',
    tags: ['Exchange'],
    summary: 'Sync My Exchange Contacts',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nSync the authenticated user\'s Outlook contacts into Rocket.Chat through the <a href=\'https://docs.rocket.chat/docs/microsoft-exchange-integration\' target=\'_blank\'>Microsoft Exchange</a> server-to-server integration.\n\nRequires the `outlook-calendar` license module. Server-to-server sync and contact sync must both be enabled (`Exchange_Contacts_Sync_Enabled`). Rate limited to 3 requests per minute per user.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
  })
  .output(
    type({
      'folders?': 'number.integer',
      'upserted?': 'number.integer',
      'modified?': 'number.integer',
      'deleted?': 'number.integer',
      'pruned?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ContactsList = os
  .route({
    method: 'GET',
    path: '/api/v1/contacts.list',
    tags: ['Contacts'],
    summary: 'List Contacts',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nList the authenticated user\'s personal contacts. Returns local contacts created in Rocket.Chat. When the workspace license includes the `outlook-calendar` module, the response also includes contacts imported by the <a href=\'https://docs.rocket.chat/docs/microsoft-exchange-integration\' target=\'_blank\'>Microsoft Exchange</a> server-to-server sync and reports their count in `syncedTotal`.\n\nWithout the `outlook-calendar` module, Outlook-synced contacts are omitted and `syncedTotal` is `0`.\n\nSortable fields: `displayName`, `emails.address`, `phones.raw`, `categories`, `companyName`, `officeLocation`, `favorite`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
  })
  .input(
    type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
      'text?': type('string'),
      'favorite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'items?': type(ContactSchema).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'syncedTotal?': type('number.integer').describe(
        'Number of Outlook-synced contacts owned by the caller. `0` without the `outlook-calendar` license.',
      ),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ContactsInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/contacts.info',
    tags: ['Contacts'],
    summary: 'Get Contact Info',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nGet one of the authenticated user\'s personal contacts by ID. Returns local contacts and, when the workspace license includes the `outlook-calendar` module, contacts imported by the <a href=\'https://docs.rocket.chat/docs/microsoft-exchange-integration\' target=\'_blank\'>Microsoft Exchange</a> server-to-server sync.\n\nWithout the `outlook-calendar` module, Outlook-synced contacts return `404`. Sync-only fields (`uid`, `externalId`, `folderId`, `lastSyncAt`) are never included in the response.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
  })
  .input(type({ contactId: type('string') }))
  .output(type({ 'contact?': ContactSchema, 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ContactsCreate = os
  .route({
    method: 'POST',
    path: '/api/v1/contacts.create',
    tags: ['Contacts'],
    summary: 'Create Contact',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nCreate a local personal contact for the authenticated user. The contact `source` is always `local`. `displayName` is built from `givenName` and optional `surname`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
  })
  .input(
    type({
      givenName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          "Enter the contact's given name. Required and must contain a non-whitespace character.",
        ),
      'surname?': type('string').describe("Enter the contact's surname."),
      'companyName?': type('string').describe("Enter the contact's company name."),
      'emails?': type(type(type({ address: 'string', 'label?': 'string', '+': 'reject' })).array())
        .and(type('unknown[] <= 10'))
        .describe('Up to 10 email addresses.'),
      'phones?': type(type(type({ raw: 'string', 'label?': 'string', '+': 'reject' })).array())
        .and(type('unknown[] <= 10'))
        .describe(
          'Up to 10 phone numbers. When `raw` includes a resolvable country code, the response also includes `e164`.',
        ),
      '+': 'reject',
    }),
  )
  .output(type({ 'contact?': ContactSchema, 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ContactsUpdate = os
  .route({
    method: 'POST',
    path: '/api/v1/contacts.update',
    tags: ['Contacts'],
    summary: 'Update Contact',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nUpdate a local personal contact owned by the authenticated user. Contacts imported by the <a href=\'https://docs.rocket.chat/docs/microsoft-exchange-integration\' target=\'_blank\'>Microsoft Exchange</a> server-to-server sync cannot be updated and return `404` with `error-contact-not-found`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
  })
  .input(
    type({
      contactId: type('string').describe('Enter the contact ID to update.'),
      givenName: type('string').describe("Enter the contact's given name."),
      'surname?': type('string').describe(
        "Enter the contact's surname. Omit the field to clear it.",
      ),
      'companyName?': type('string').describe("Enter the contact's company name."),
      'emails?': type(
        type(type({ address: 'string', 'label?': 'string', '+': 'reject' })).array(),
      ).and(type('unknown[] <= 10')),
      'phones?': type(type(type({ raw: 'string', 'label?': 'string', '+': 'reject' })).array()).and(
        type('unknown[] <= 10'),
      ),
      '+': 'reject',
    }),
  )
  .output(type({ 'contact?': ContactSchema, 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ContactsDelete = os
  .route({
    method: 'POST',
    path: '/api/v1/contacts.delete',
    tags: ['Contacts'],
    summary: 'Delete Contact',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nDelete a local personal contact owned by the authenticated user. Contacts imported by the <a href=\'https://docs.rocket.chat/docs/microsoft-exchange-integration\' target=\'_blank\'>Microsoft Exchange</a> server-to-server sync cannot be deleted here and return `404` with `error-contact-not-found`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
  })
  .input(
    type({ contactId: type('string').describe('Enter the contact ID to delete.'), '+': 'reject' }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ContactsFavorite = os
  .route({
    method: 'POST',
    path: '/api/v1/contacts.favorite',
    tags: ['Contacts'],
    summary: 'Favorite Contact',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nMark or unmark a personal contact as favorite. Works for local contacts and for Outlook contacts synced with the Microsoft Graph provider. Contacts synced with EWS keep their favorite state in Outlook, so this endpoint returns `404` with `error-contact-not-found` for those contacts.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
  })
  .input(
    type({
      contactId: type('string').describe('Enter the contact ID.'),
      favorite: type('boolean').describe(
        'Enter `true` to favorite the contact, or `false` to remove the favorite.',
      ),
      '+': 'reject',
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAppsPublicAppIdIncoming = os
  .route({
    method: 'POST',
    path: '/api/apps/public/{app-id}/incoming',
    tags: ['Rasa App'],
    summary: 'Close Chat or Perform Handover',
    description:
      'Close a chat session or perform handover. The appropriate endpoint URL including the `appId` for  closing chat or perfoming handover in your workspace is displayed under **App Info > Details > APIs > POST incoming** section of the Rasa app.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|5.0.0     | Added       |',
  })
  .input(
    type({
      'app-id': type('string'),
      action: type('string').describe('The action can either be `handover` or `close-chat`. '),
      sessionId: type('string').describe('The ID of the Rasa session.'),
      'actionData?': type({
        'targetDepartment?': type('string').describe('The targeted department.'),
      }),
    }),
  )
  .output(type({ 'msg?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideoConferenceJitsiUpdateTimeout = os
  .route({
    method: 'POST',
    path: '/api/v1/video-conference/jitsi.update-timeout',
    tags: ['Jitsi App'],
    summary: 'Update Jitsi Timeout',
    description:
      '### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.74.0        | Added       |',
  })
  .input(
    type({
      roomId: type('string').describe('The room Id of the room to update the jitsi timeout.'),
    }),
  )
  .output(type({ 'jitsiTimeout?': 'string', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAppsPublicAppIdTemplateMessage = os
  .route({
    method: 'POST',
    path: '/api/apps/public/{appId}/templateMessage',
    tags: ['WhatsApp'],
    summary: 'Send a WhatsApp Template Message',
    description:
      'Use this endpoint to send WhatsApp template messages directly to specified contacts from your workspace.\n\n1. Click the **Marketplace** icon from the main menu. Select **Explore** from the drop-down menu.\n2. Locate your preferred <a href="https://docs.rocket.chat/docs/whatsapp-apps" target="_blank">WhatsApp App</a>.\n3. Go to *App Info > Details > APIs* and find the `POST templateMessage` section.\n4. Copy the `POST templateMessage` endpoint URL for your WhatsApp app from the provided curl example. This URL includes the required `appId`. Send a template message request using this URL as the endpoint.\n\nBefore sending template messages from Rocket.Chat through any <a href="https://docs.rocket.chat/docs/whatsapp-apps" target="_blank">WhatsApp App</a>, ensure that you have set up the templates in respective WhatsApp provider account. Refer to the official guide for details on <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#set-up-template-messages-on-whatsapp" target="_blank">configuring template messages for each WhatsApp app</a>.',
  })
  .input(
    type({
      appId: type('string'),
      phoneNumbers: type('string[]').describe(
        'Recipient WhatsApp IDs where you want to send the template message. You can validate a WhatsApp id from <a href="https://developers.facebook.com/docs/whatsapp/on-premises/reference/contacts" target="_blank">here</a>.',
      ),
      connectedWhatsAppNo: type('string').describe(
        'The WhatsApp Number from which you want to send this template message. The WhatsApp number connected to your workspace via the app.',
      ),
      'targetAgent?': type('string').describe(
        'Username of the agent you want to transfer the chat to when the WhatsApp user replies.',
      ),
      'targetDepartment?': type('string').describe(
        'Department name or ID where you want to transfer the chat to when the WhatsApp user replies.',
      ),
      template: type({
        'namespace?': 'string',
        'name?': 'string',
        'language?': type({ 'code?': 'string', 'policy?': 'string' }),
        'components?': type(
          type({
            'type?': 'string',
            'parameters?': type(type({ 'type?': 'string', 'text?': 'string' })).array(),
          }),
        ).array(),
      }).describe(
        'Provide the details of the template message you want to send. The structure of the template object may differ depending on the template defined within your WhatsApp provider account. For further clarification, refer to the official guide on <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#api-endpoint" target="_blank">sending template messages via API in Rocket.Chat</a>. The example template object provided here is based on the configuration outlined in the official guide for the <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#whatsapp-cloud" target="_blank">WhatsApp Cloud App</a>.\n\nIf your template message includes parameters, make sure to replace all of them with the appropriate information before sending. Failure to do so may lead to an error.',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
