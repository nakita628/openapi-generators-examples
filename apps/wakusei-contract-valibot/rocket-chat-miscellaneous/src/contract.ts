import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { ContactSchema } from './components'

export const contract = {
  getApiV1EmailInboxList: oc
    .route({
      method: 'GET',
      path: '/api/v1/email-inbox.list',
      tags: ['Email Inbox'],
      summary: 'List Email Inbox',
      description:
        'Gets Omnichannel email inbox list.\n\nPermissions required:- `manage-email-inbox`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n|3.11.0-rc.0         | Added       |',
    })
    .input(
      v.object({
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
        sort: v.optional(v.any()),
        count: v.optional(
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
      v.partial(
        v.object({
          emailInboxes: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                active: v.boolean(),
                name: v.string(),
                email: v.string(),
                description: v.string(),
                senderInfo: v.string(),
                department: v.string(),
                smtp: v.partial(
                  v.object({
                    server: v.string(),
                    port: v.pipe(v.number(), v.integer()),
                    username: v.string(),
                    password: v.string(),
                    secure: v.boolean(),
                  }),
                ),
                imap: v.partial(
                  v.object({
                    server: v.string(),
                    port: v.pipe(v.number(), v.integer()),
                    username: v.string(),
                    password: v.string(),
                    secure: v.boolean(),
                  }),
                ),
                _createdAt: v.string(),
                _updatedAt: v.string(),
                _createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    ),
  postApiV1EmailInbox: oc
    .route({
      method: 'POST',
      path: '/api/v1/email-inbox',
      tags: ['Email Inbox'],
      summary: 'Set Email Inbox',
      description:
        'Configure the Omnichannel email inbox for your server.\n\nPermissions required:- `manage-email-inbox`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.11.0-rc.0         | Added       |',
    })
    .input(
      v.object({
        _id: v.optional(v.pipe(v.string(), v.description('Email Id'))),
        name: v.pipe(v.string(), v.description('The name you wish to set for your email.')),
        email: v.pipe(v.string(), v.description('The email to be used')),
        active: v.pipe(v.boolean(), v.description('Set whether or not the email is active.')),
        description: v.optional(
          v.pipe(v.string(), v.description('The description for this entry.')),
        ),
        senderInfo: v.optional(
          v.pipe(v.string(), v.description('Sender info to be attached on outgoing emails.')),
        ),
        department: v.optional(
          v.pipe(v.string(), v.description('The department to which the email will be available.')),
        ),
        smtp: v.pipe(
          v.partial(
            v.object({
              password: v.string(),
              port: v.pipe(v.number(), v.integer()),
              secure: v.boolean(),
              server: v.string(),
              username: v.string(),
            }),
          ),
          v.description('An object with your SMTP credentials to be used for outgoing emails.'),
        ),
        imap: v.pipe(
          v.partial(
            v.object({
              password: v.string(),
              port: v.pipe(v.number(), v.integer()),
              secure: v.boolean(),
              server: v.string(),
              username: v.string(),
            }),
          ),
          v.description('An object having your IMAP credentials to be used for incomming emails.'),
        ),
      }),
    )
    .output(v.partial(v.object({ _id: v.string(), success: v.boolean() }))),
  getApiV1EmailInboxId: oc
    .route({
      method: 'GET',
      path: '/api/v1/email-inbox/{_id}',
      tags: ['Email Inbox'],
      summary: 'Get Email Inbox by ID',
      description:
        'Gets Omnichannel email inbox by ID.\n\nPermissions required: `manage-email-inbox`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|5.3.0       | Not Found Error Added       |\n|3.11.0-rc.0         | Added       |',
    })
    .input(v.object({ _id: v.string() }))
    .output(
      v.partial(
        v.object({
          _id: v.string(),
          active: v.boolean(),
          name: v.string(),
          email: v.string(),
          description: v.string(),
          senderInfo: v.string(),
          department: v.string(),
          smtp: v.partial(
            v.object({
              server: v.string(),
              port: v.pipe(v.number(), v.integer()),
              username: v.string(),
              password: v.string(),
              secure: v.boolean(),
            }),
          ),
          imap: v.partial(
            v.object({
              server: v.string(),
              port: v.pipe(v.number(), v.integer()),
              username: v.string(),
              password: v.string(),
              secure: v.boolean(),
            }),
          ),
          _createdAt: v.string(),
          _updatedAt: v.string(),
          _createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
          success: v.boolean(),
        }),
      ),
    ),
  deleteApiV1EmailInboxId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/email-inbox/{_id}',
      tags: ['Email Inbox'],
      summary: 'Delete Email Inbox by ID',
      description:
        'Delete Omnichannel email inbox using ID.\n\nPermissions required: `manage-email-inbox`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.11.0-rc.0         | Added       |',
    })
    .input(v.object({ _id: v.string() }))
    .output(v.partial(v.object({ _id: v.string(), success: v.boolean() }))),
  getApiV1EmailInboxSearch: oc
    .route({
      method: 'GET',
      path: '/api/v1/email-inbox.search',
      tags: ['Email Inbox'],
      summary: 'Search Email Inbox',
      description:
        'Searches Omnichannel email inbox by email address.\n\nPermissions required: `manage-email-inbox`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.11.0-rc.0         | Added       |',
    })
    .input(v.object({ email: v.string() }))
    .output(
      v.partial(
        v.object({
          emailInbox: v.partial(
            v.object({
              _id: v.string(),
              active: v.boolean(),
              name: v.string(),
              email: v.string(),
              description: v.string(),
              senderInfo: v.string(),
              department: v.string(),
              smtp: v.partial(
                v.object({
                  server: v.string(),
                  port: v.pipe(v.number(), v.integer()),
                  username: v.string(),
                  password: v.string(),
                  secure: v.boolean(),
                }),
              ),
              imap: v.partial(
                v.object({
                  server: v.string(),
                  port: v.pipe(v.number(), v.integer()),
                  username: v.string(),
                  password: v.string(),
                  secure: v.boolean(),
                }),
              ),
              _createdAt: v.string(),
              _updatedAt: v.string(),
              _createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    ),
  postApiV1EmailInboxSendTestId: oc
    .route({
      method: 'POST',
      path: '/api/v1/email-inbox.send-test/{_id}',
      tags: ['Email Inbox'],
      summary: 'Send Test Email',
      description:
        "Send a test email from an Omnichannel email inbox to check its configuration. The workspace sends the email through the inbox's SMTP server to the verified email address of the authenticated user.\n\nThe authenticated user must have a verified email address.\n\nA successful response means the workspace queued the email. It doesn't confirm that the email was delivered.\n\nPermission required: `manage-email-inbox`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.11.0         | Added       |",
    })
    .input(v.object({ _id: v.string() }))
    .output(v.partial(v.object({ _id: v.string(), success: v.boolean() }))),
  getApiV1ShieldSvg: oc
    .route({
      method: 'GET',
      path: '/api/v1/shield.svg',
      summary: 'Shield SVG',
      description:
        'A simple method, requires no authentication, that returns the shield svg(badge) to add in your website. It must have `API_Enable_Shields` enabled.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.55.0        | Added       |',
    })
    .input(
      v.object({
        type: v.optional(v.string()),
        icon: v.optional(v.string()),
        channel: v.string(),
        name: v.string(),
      }),
    ),
  getApiV1Spotlight: oc
    .route({
      method: 'GET',
      path: '/api/v1/spotlight',
      summary: 'Spotlight',
      description:
        "Searches for users or rooms that are visible to the user. It will only return rooms that user didn't join yet.\n\nIf the  <a href=\"https://docs.rocket.chat/docs/accounts\" target=\"_blank\">`Allow Anonymous Read` setting</a> is enabled, anonymous callers can use this endpoint to resolve public channels through the navbar search.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.9.0       | Changed the rate limit to 100 requests every 100 seconds per client IP address. |\n|8.6.0       | Added `usernames`, `type`, and `rid` query parameters, and allowed anonymous read when `Allow Anonymous Read` is enabled. |\n|0.64.0       | Added support to '#' and '@' searches, for channels and users respectively.       |\n|0.61.0      | Added       |",
    })
    .input(
      v.object({
        query: v.string(),
        usernames: v.optional(v.string()),
        type: v.optional(v.string()),
        rid: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          users: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                name: v.string(),
                username: v.string(),
                status: v.string(),
                avatarETag: v.string(),
              }),
            ),
          ),
          rooms: v.array(v.object({})),
          success: v.boolean(),
        }),
      ),
    ),
  getApiV1SmtpCheck: oc
    .route({
      method: 'GET',
      path: '/api/v1/smtp.check',
      summary: 'Check SMTP',
      description:
        'Use this endpoint to verify whether or not SMTP has been configured in the workspace.',
    })
    .output(v.partial(v.object({ isSMTPConfigured: v.boolean(), success: v.boolean() }))),
  postApiV1Fingerprint: oc
    .route({
      method: 'POST',
      path: '/api/v1/fingerprint',
      summary: 'Update Fingerprint',
      description:
        'Confirms how the workspace deployment should be handled after Rocket.Chat detects a change to its deployment fingerprint.\n\nOn startup, Rocket.Chat generates a deployment fingerprint based on the configured Site_Url and MongoDB connection string. If the generated fingerprint differs from the stored value, Rocket.Chat assumes the workspace may have been duplicated, migrated, or reconfigured.\n\nUse this endpoint to confirm how the deployment should be treated:\n\n- `new-workspace`: Treats the deployment as a new workspace. This clears the existing Rocket.Chat Cloud registration data and related credentials so the workspace can register again as a new instance. Use this option for cloned environments, staging instances created from production backups, or other duplicated deployments.\n\n- `updated-configuration`: Confirms that the deployment is the same workspace and that only its configuration has changed. This preserves the existing Rocket.Chat Cloud registration and is intended for legitimate migrations, infrastructure changes, or Site_Url updates.\n\nAfter processing either option, Rocket.Chat marks the deployment fingerprint as verified and dismisses the fingerprint verification prompt.\n\nPermission required: `manage-cloud`\n  \n### Changelog\n| Version | Description | \n| ------- | ----------- | \n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n| 8.6.0 | Added an authorization check. Callers without the `manage-cloud` permission now receive a `403` error instead of a successful response. |',
    })
    .input(
      v.object({
        setDeploymentAs: v.pipe(
          v.string(),
          v.description(
            'Specifies how Rocket.Chat should handle a detected deployment fingerprint change. Use `new-workspace` to reset the current workspace registration and register the deployment as a new workspace, or `updated-configuration` to preserve the existing workspace registration and confirm that only the deployment configuration has changed. Either `new-workspace` or `updated-configuration`.',
          ),
          v.metadata({ examples: ['new-workspace'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
  getApiV1LicensesInfo: oc
    .route({
      method: 'GET',
      path: '/api/v1/licenses.info',
      tags: ['Licenses'],
      summary: 'Get Licenses',
      description:
        'Retrieves a list of all registered licenses and the details in the workspace.\n\nPermission required: `view-privileged-setting`.\n\nThe `licenses.isEnterprise` and `licenses.get` endpoints have been removed from 7.0. Use this endpoint instead.',
    })
    .output(
      v.partial(
        v.object({
          license: v.partial(
            v.object({
              license: v.partial(
                v.object({
                  version: v.string(),
                  information: v.partial(
                    v.object({
                      id: v.string(),
                      autoRenew: v.boolean(),
                      createdAt: v.string(),
                      visualExpiration: v.string(),
                      notifyAdminsAt: v.string(),
                      notifyUsersAt: v.string(),
                      trial: v.boolean(),
                      cancellable: v.boolean(),
                      offline: v.boolean(),
                      grantedBy: v.partial(v.object({})),
                      grantedTo: v.partial(v.object({})),
                      tags: v.array(v.partial(v.object({ name: v.string(), color: v.string() }))),
                    }),
                  ),
                  validation: v.partial(
                    v.object({
                      serverUrls: v.array(
                        v.partial(v.object({ value: v.string(), type: v.string() })),
                      ),
                      cloudWorkspaceId: v.string(),
                      serverUniqueId: v.string(),
                      validPeriods: v.array(
                        v.partial(
                          v.object({ validUntil: v.string(), invalidBehavior: v.string() }),
                        ),
                      ),
                      legalTextAgreement: v.partial(
                        v.object({ type: v.string(), acceptedVia: v.string() }),
                      ),
                      statisticsReport: v.partial(
                        v.object({
                          required: v.boolean(),
                          allowedStaleInDays: v.pipe(v.number(), v.integer()),
                        }),
                      ),
                    }),
                  ),
                  grantedModules: v.array(v.partial(v.object({ module: v.string() }))),
                  limits: v.partial(
                    v.object({
                      guestUsers: v.array(
                        v.partial(
                          v.object({ max: v.pipe(v.number(), v.integer()), behavior: v.string() }),
                        ),
                      ),
                      roomsPerGuest: v.array(
                        v.partial(
                          v.object({ max: v.pipe(v.number(), v.integer()), behavior: v.string() }),
                        ),
                      ),
                      monthlyActiveContacts: v.array(
                        v.partial(
                          v.object({ max: v.pipe(v.number(), v.integer()), behavior: v.string() }),
                        ),
                      ),
                    }),
                  ),
                  cloudMeta: v.partial(v.object({})),
                }),
              ),
              activeModules: v.array(v.string()),
              preventedActions: v.partial(
                v.object({
                  activeUsers: v.boolean(),
                  guestUsers: v.boolean(),
                  roomsPerGuest: v.boolean(),
                  privateApps: v.boolean(),
                  marketplaceApps: v.boolean(),
                  monthlyActiveContacts: v.boolean(),
                }),
              ),
              limits: v.partial(
                v.object({
                  activeUsers: v.partial(v.object({ max: v.pipe(v.number(), v.integer()) })),
                  guestUsers: v.partial(v.object({ max: v.pipe(v.number(), v.integer()) })),
                  privateApps: v.partial(v.object({ max: v.pipe(v.number(), v.integer()) })),
                  marketplaceApps: v.partial(v.object({ max: v.pipe(v.number(), v.integer()) })),
                  monthlyActiveContacts: v.partial(
                    v.object({ max: v.pipe(v.number(), v.integer()) }),
                  ),
                }),
              ),
              tags: v.array(v.partial(v.object({ name: v.string(), color: v.string() }))),
              trial: v.boolean(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    ),
  postApiV1LicensesAdd: oc
    .route({
      method: 'POST',
      path: '/api/v1/licenses.add',
      tags: ['Licenses'],
      summary: 'Add License',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nYou may want to <a href="https://docs.rocket.chat/docs/rocketchat-air-gapped-deployment" target="_blank">deploy your workspace in an air-gapped environment</a>. Since the server has no internet to communicate with the cloud, we provide a license for your subscribed plan that you can apply manually to upgrade your workspace.\n\nPermission required: `edit-privileged-setting`.\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.10.0         | Added       |\n\nA successful response only means the license provided follows the accepted format. Check your <a href="https://docs.rocket.chat/docs/subscription" target="_blank">workspace subscription</a> to confirm if the license is valid and was applied to your workspace. Alternatively, you can check <b><a href="https://developer.rocket.chat/apidocs/get-licenses-1" target="_blank">Get Licenses</a></b> endpoint.',
    })
    .input(v.partial(v.object({ license: v.string() })))
    .output(v.partial(v.object({ success: v.boolean() }))),
  postApiV1LicensesValidate: oc
    .route({
      method: 'POST',
      path: '/api/v1/licenses.validate',
      tags: ['Licenses'],
      summary: 'Validate License',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nValidates a Rocket.Chat license against the current workspace without applying it. Use this endpoint to preview a license before applying it with the <b><a href="https://developer.rocket.chat/apidocs/add-license" target="_blank">Add License</a></b> endpoint. It accepts both V2 and V3 (JWT) license formats.\n\nA valid license returns a success response. An invalid license returns a failure response with the validation behaviors that rejected it listed in the `reasons` array.\n\nPermission required: `edit-privileged-setting`.\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.7.0         | Added       |',
    })
    .input(
      v.object({
        license: v.pipe(v.string(), v.description('The encrypted license string to validate.')),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
  getApiV1LicensesMaxActiveUsers: oc
    .route({
      method: 'GET',
      path: '/api/v1/licenses.maxActiveUsers',
      tags: ['Licenses'],
      summary: 'Get Maximum Active User',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieves a list of the maximum active users.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|4.0.0         | Added       |',
    })
    .output(
      v.partial(
        v.object({
          maxActiveUsers: v.pipe(v.number(), v.integer()),
          activeUsers: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    ),
  getApiV1CommandsGet: oc
    .route({
      method: 'GET',
      path: '/api/v1/commands.get',
      tags: ['Commands'],
      summary: 'Get Slash Command',
      description:
        'Get details of a specific slash command.\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.60.2       | Added       |',
    })
    .input(v.object({ command: v.string() }))
    .output(
      v.partial(
        v.object({
          command: v.partial(
            v.object({
              command: v.string(),
              params: v.string(),
              description: v.string(),
              clientOnly: v.boolean(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    ),
  getApiV1CommandsList: oc
    .route({
      method: 'GET',
      path: '/api/v1/commands.list',
      tags: ['Commands'],
      summary: 'List Slash Commands',
      description:
        'Lists all available slash commands.\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n|0.60.2      | Added       |',
    })
    .input(
      v.object({
        count: v.optional(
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
        sort: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          commands: v.array(v.partial(v.object({ command: v.string(), clientOnly: v.boolean() }))),
          offset: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    ),
  getApiV1CommandsPreview: oc
    .route({
      method: 'GET',
      path: '/api/v1/commands.preview',
      tags: ['Commands'],
      summary: "Get Command's Preview Data",
      description:
        "Fetches the command's preview data or executes the preview item.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |",
    })
    .input(v.object({ command: v.string(), roomId: v.string(), params: v.optional(v.string()) }))
    .output(v.partial(v.object({ success: v.boolean() }))),
  postApiV1CommandsPreview: oc
    .route({
      method: 'POST',
      path: '/api/v1/commands.preview',
      tags: ['Commands'],
      summary: "Execute command's preview item",
      description:
        '### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n|3.0.0      | Added `tmid` and `triggerId` fields       |\n|0.65.0      | Added|',
    })
    .input(
      v.object({
        command: v.pipe(v.string(), v.description('The name of the command to be executed.')),
        roomId: v.pipe(v.string(), v.description('The ID of the room.')),
        tmid: v.pipe(v.string(), v.description('The ID of the thread to run the command.')),
        params: v.optional(
          v.pipe(
            v.string(),
            v.description('Parameters of the command if required. It is `undefined` by default.'),
          ),
        ),
        triggerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The triggerId generated by the client that allows the command to interact with the UI',
            ),
          ),
        ),
        previewItem: v.pipe(
          v.object({
            id: v.pipe(v.string(), v.description('The ID of the selected preview item')),
            type: v.pipe(v.string(), v.description('The type of the selected preview item')),
            value: v.pipe(v.string(), v.description('The value of the selected preview item')),
          }),
          v.description('The data of the preview item to be executed by the command'),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
  postApiV1CommandsRun: oc
    .route({
      method: 'POST',
      path: '/api/v1/commands.run',
      tags: ['Commands'],
      summary: 'Execute a Slash Command',
      description:
        'Execute a slash command in the specified room.\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n|3.0.0      | Added `triggerId` property       |\n|2.0.0      | Added `tmid` property      |\n|0.60.2      | Added        |',
    })
    .input(
      v.object({
        command: v.pipe(v.string(), v.description('The name of the command to be executed.')),
        roomId: v.pipe(v.string(), v.description('The ID of the room.')),
        params: v.optional(
          v.pipe(
            v.string(),
            v.description('Parameters of the command if required. It is `undefined` by default'),
          ),
        ),
        tmid: v.optional(
          v.pipe(v.string(), v.description('The ID of the thread to run the command.')),
        ),
        triggerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The triggerId generated by the client that allows the command to interact with the UI',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
  postApiV1Mailer: oc
    .route({
      method: 'POST',
      path: '/api/v1/mailer',
      tags: ['Mailer'],
      summary: 'Send Mailer Endpoint',
      description:
        "Send emails to users from your workspace. Make sure that you have configured the <a href='https://docs.rocket.chat/docs/configure-email' target='_blank'>email settings</a> in the workspace.\n\n| Version      | Description |\n| ---------------- | ------------|\n|5.4.0      | Added      |",
    })
    .input(
      v.object({
        from: v.pipe(v.string(), v.description('A valid email address to send mails from.')),
        subject: v.pipe(v.string(), v.description('The subject of the email.')),
        body: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The body of the email. You must use `[unsubscribe]` for the unsubscription link. You may use `[name]`, `[fname]`, `[lname]` for the user's full name, first name or last name, respectively. You may use `[email]` for the user's email.",
            ),
          ),
        ),
        dryrun: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A boolean value. If true, will only send one email to the same address as in the `From` parameter.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
  postApiV1MailerUnsubscribe: oc
    .route({
      method: 'POST',
      path: '/api/v1/mailer.unsubscribe',
      tags: ['Mailer'],
      summary: 'Mailer Unsubscribe Endpoint',
      description:
        'Send emails to users from your workspace.\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|5.4.0         | Added      |',
    })
    .input(
      v.object({
        _id: v.pipe(v.string(), v.description('The user id of the user that created the mailer')),
        createdAt: v.pipe(v.string(), v.description('The time the mailer was created')),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
  getApiV1CalendarEventsList: oc
    .route({
      method: 'GET',
      path: '/api/v1/calendar-events.list',
      tags: ['Calendar Events'],
      summary: 'Get List of Calendar Events',
      description:
        "Use this endpoint to view the list of your calendar events for a specific date.\n\nWhen the <a href='https://docs.rocket.chat/docs/microsoft-exchange-integration' target='_blank'>Microsoft Exchange</a> integration runs in server-to-server mode, it imports your Outlook events with `source` set to `outlook`. The response includes these events only if the workspace license includes the `outlook-calendar` module.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | License-gated Outlook-synced events. Added `source` and `seriesMasterId`. |\n| 6.3.0   | Added |",
    })
    .input(v.object({ date: v.pipe(v.string(), v.metadata({ examples: ['2025-01-01'] })) }))
    .output(v.partial(v.object({ data: v.array(v.partial(v.object({}))), success: v.boolean() }))),
  getApiV1CalendarEventsInfo: oc
    .route({
      method: 'GET',
      path: '/api/v1/calendar-events.info',
      tags: ['Calendar Events'],
      summary: 'Get Calendar Event Info',
      description:
        "Use this endpoint to get information about a specific calendar event.\n\nIf the event was imported by the <a href='https://docs.rocket.chat/docs/microsoft-exchange-integration' target='_blank'>Microsoft Exchange</a> server-to-server sync (`source` is `outlook`) and the workspace license does not include the `outlook-calendar` module, the endpoint returns a `400` error.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added `source` and `seriesMasterId`. License-gated Outlook-synced events. |\n| 6.3.0   | Added |",
    })
    .input(
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['6909b8ea4e7e8bcf6985b1a8'] })) }),
    )
    .output(
      v.partial(
        v.object({
          event: v.partial(
            v.object({
              _id: v.string(),
              uid: v.string(),
              startTime: v.string(),
              endTime: v.string(),
              subject: v.string(),
              description: v.string(),
              meetingUrl: v.nullable(v.string()),
              reminderMinutesBeforeStart: v.pipe(v.number(), v.integer()),
              reminderTime: v.string(),
              notificationSent: v.boolean(),
              _updatedAt: v.string(),
              source: v.pipe(
                v.string(),
                v.description(
                  'The integration that owns the event. Set to `outlook` for events imported by the Microsoft Exchange server-to-server sync. Not present on events created in Rocket.Chat or imported by the legacy desktop integration.',
                ),
              ),
              seriesMasterId: v.pipe(
                v.string(),
                v.description(
                  'The external ID of the recurring series that the event belongs to. Set on occurrences of recurring events imported by the Microsoft Exchange server-to-server sync.',
                ),
              ),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    ),
  postApiV1CalendarEventsCreate: oc
    .route({
      method: 'POST',
      path: '/api/v1/calendar-events.create',
      tags: ['Calendar Events'],
      summary: 'Create Calendar Event',
      description:
        "Create a new calendar event.\n\nWhen the <a href='https://docs.rocket.chat/docs/microsoft-exchange-integration' target='_blank'>Microsoft Exchange</a> integration mode is set to server-to-server, the workspace syncs Outlook events on the server. In that mode, requests that include `externalId` fail with `error-calendar-managed-by-server-sync`. Requests without `externalId` still create a Rocket.Chat event.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added `error-calendar-managed-by-server-sync`. |\n| 7.6.0   | Added `busy` parameter. |\n| 6.3.0   | Added |",
    })
    .input(
      v.object({
        startTime: v.pipe(
          v.string(),
          v.description('Enter the time at which the event starts.'),
          v.metadata({ examples: ['2025-11-05T07:17:00.000Z'] }),
        ),
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Enter the time at which the event ends.'),
            v.metadata({ examples: ['2025-11-05T07:18:00.000Z'] }),
          ),
        ),
        subject: v.pipe(v.string(), v.description('Enter a subject for the event.')),
        description: v.pipe(v.string(), v.description('Enter a description for the event.')),
        reminderMinutesBeforeStart: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Enter the number of minutes before the event that the reminder should be sent.',
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        busy: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enter whether or not you want to set your status as busy.'),
          ),
        ),
        externalId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If you want to use an external event from another calendar, enter the event ID (eid) of the external calendar event.',
            ),
            v.metadata({
              examples: [
                'NWwwcnU3NmM1NW03dDRtZGdkMWNjNDRmamsgcmFjaGFuYS52aXNhdmFkaXlhQHJvY2tldC5jaGF0',
              ],
            }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ id: v.string(), success: v.boolean() }))),
  postApiV1CalendarEventsUpdate: oc
    .route({
      method: 'POST',
      path: '/api/v1/calendar-events.update',
      tags: ['Calendar Events'],
      summary: 'Update Calendar Event',
      description:
        "Update an existing calendar event.\n\nYou can't update events imported by the <a href='https://docs.rocket.chat/docs/microsoft-exchange-integration' target='_blank'>Microsoft Exchange</a> server-to-server sync (`source` is `outlook`). The request fails with `error-calendar-event-owned-by-outlook-sync`. Change these events in Outlook instead.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added `error-calendar-event-owned-by-outlook-sync`. |\n| 7.6.0   | Added `busy` parameter. |\n| 6.3.0   | Added |",
    })
    .input(
      v.object({
        eventId: v.pipe(v.string(), v.description('Enter the event ID that you want to update.')),
        startTime: v.pipe(v.string(), v.description('Enter the time at which the event starts.')),
        endTime: v.optional(
          v.pipe(v.string(), v.description('Enter the time at which the event ends.')),
        ),
        subject: v.pipe(v.string(), v.description('Enter a subject for the event.')),
        description: v.pipe(v.string(), v.description('Enter a description for the event.')),
        reminderMinutesBeforeStart: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Enter the number of minutes before the event that the reminder should be sent.',
            ),
          ),
        ),
        busy: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enter whether or not you want to set your status as busy.'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
  postApiV1CalendarEventsDelete: oc
    .route({
      method: 'POST',
      path: '/api/v1/calendar-events.delete',
      tags: ['Calendar Events'],
      summary: 'Delete Calendar Event',
      description:
        "Delete a specific calendar event.\n\nYou can't delete events imported by the <a href='https://docs.rocket.chat/docs/microsoft-exchange-integration' target='_blank'>Microsoft Exchange</a> server-to-server sync (`source` is `outlook`). The request fails with `error-calendar-event-owned-by-outlook-sync`. Delete these events in Outlook instead.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added `error-calendar-event-owned-by-outlook-sync`. |\n| 6.3.0   | Added |",
    })
    .input(
      v.object({
        eventId: v.pipe(
          v.string(),
          v.description('Enter the event ID that you want to delete.'),
          v.metadata({ examples: ['6909b8ea4e7e8bcf6985b1a8'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
  postApiV1CalendarEventsImport: oc
    .route({
      method: 'POST',
      path: '/api/v1/calendar-events.import',
      tags: ['Calendar Events'],
      summary: 'Import Calendar Event',
      description:
        "Use this endpoint to import an exteral calendar event.\n\nWhen the <a href='https://docs.rocket.chat/docs/microsoft-exchange-integration' target='_blank'>Microsoft Exchange</a> integration mode is set to server-to-server, the workspace syncs Outlook events on the server and this endpoint fails with `error-calendar-managed-by-server-sync`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added `error-calendar-managed-by-server-sync`. |\n| 7.6.0   | Added `busy` parameter. |\n| 6.3.0   | Added |",
    })
    .input(
      v.object({
        externalId: v.pipe(
          v.string(),
          v.description('Enter the event ID (eid) of the external calendar event.'),
        ),
        startTime: v.pipe(v.string(), v.description('Enter the time at which the event begins.')),
        endTime: v.optional(
          v.pipe(v.string(), v.description('Enter the time at which the event ends.')),
        ),
        subject: v.pipe(v.string(), v.description('Enter the event subject.')),
        description: v.pipe(v.string(), v.description('Enter the event description.')),
        reminderMinutesBeforeStart: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Enter the number of minutes before the event that the reminder must be sent.',
            ),
          ),
        ),
        busy: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enter whether or not you want to set your status as busy.'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ id: v.string(), success: v.boolean() }))),
  postApiV1ExchangeTestConnection: oc
    .route({
      method: 'POST',
      path: '/api/v1/exchange.testConnection',
      tags: ['Exchange'],
      summary: 'Test Exchange Connection',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nTest whether Rocket.Chat can connect to Microsoft Exchange with the workspace <a href=\'https://docs.rocket.chat/docs/microsoft-exchange-integration\' target=\'_blank\'>Microsoft Exchange</a> server-to-server settings.\n\nRequires the `outlook-calendar` license module and the `test-admin-options` permission. Server-to-server sync must be enabled (`Outlook_Calendar_Enabled` on and Integration mode set to server-to-server).\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
    })
    .output(
      v.partial(
        v.object({
          provider: v.pipe(
            v.string(),
            v.description('The configured Exchange sync provider. Either `ews` or `graph`.'),
          ),
          message: v.string(),
          success: v.boolean(),
        }),
      ),
    ),
  postApiV1ExchangeSyncMyCalendar: oc
    .route({
      method: 'POST',
      path: '/api/v1/exchange.syncMyCalendar',
      tags: ['Exchange'],
      summary: 'Sync My Exchange Calendar',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nSync the authenticated user\'s Outlook calendar into Rocket.Chat through the <a href=\'https://docs.rocket.chat/docs/microsoft-exchange-integration\' target=\'_blank\'>Microsoft Exchange</a> server-to-server integration.\n\nRequires the `outlook-calendar` license module. Server-to-server sync must be enabled. Rate limited to 5 requests per minute per user.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
    })
    .output(
      v.partial(
        v.object({
          upserted: v.pipe(v.number(), v.integer()),
          modified: v.pipe(v.number(), v.integer()),
          deleted: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    ),
  postApiV1ExchangeSyncMyContacts: oc
    .route({
      method: 'POST',
      path: '/api/v1/exchange.syncMyContacts',
      tags: ['Exchange'],
      summary: 'Sync My Exchange Contacts',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nSync the authenticated user\'s Outlook contacts into Rocket.Chat through the <a href=\'https://docs.rocket.chat/docs/microsoft-exchange-integration\' target=\'_blank\'>Microsoft Exchange</a> server-to-server integration.\n\nRequires the `outlook-calendar` license module. Server-to-server sync and contact sync must both be enabled (`Exchange_Contacts_Sync_Enabled`). Rate limited to 3 requests per minute per user.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
    })
    .output(
      v.partial(
        v.object({
          folders: v.pipe(v.number(), v.integer()),
          upserted: v.pipe(v.number(), v.integer()),
          modified: v.pipe(v.number(), v.integer()),
          deleted: v.pipe(v.number(), v.integer()),
          pruned: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    ),
  getApiV1ContactsList: oc
    .route({
      method: 'GET',
      path: '/api/v1/contacts.list',
      tags: ['Contacts'],
      summary: 'List Contacts',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nList the authenticated user\'s personal contacts. Returns local contacts created in Rocket.Chat. When the workspace license includes the `outlook-calendar` module, the response also includes contacts imported by the <a href=\'https://docs.rocket.chat/docs/microsoft-exchange-integration\' target=\'_blank\'>Microsoft Exchange</a> server-to-server sync and reports their count in `syncedTotal`.\n\nWithout the `outlook-calendar` module, Outlook-synced contacts are omitted and `syncedTotal` is `0`.\n\nSortable fields: `displayName`, `emails.address`, `phones.raw`, `categories`, `companyName`, `officeLocation`, `favorite`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
    })
    .input(
      v.object({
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
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
        text: v.optional(v.string()),
        favorite: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          items: v.array(ContactSchema),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          syncedTotal: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Number of Outlook-synced contacts owned by the caller. `0` without the `outlook-calendar` license.',
            ),
          ),
          success: v.boolean(),
        }),
      ),
    ),
  getApiV1ContactsInfo: oc
    .route({
      method: 'GET',
      path: '/api/v1/contacts.info',
      tags: ['Contacts'],
      summary: 'Get Contact Info',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nGet one of the authenticated user\'s personal contacts by ID. Returns local contacts and, when the workspace license includes the `outlook-calendar` module, contacts imported by the <a href=\'https://docs.rocket.chat/docs/microsoft-exchange-integration\' target=\'_blank\'>Microsoft Exchange</a> server-to-server sync.\n\nWithout the `outlook-calendar` module, Outlook-synced contacts return `404`. Sync-only fields (`uid`, `externalId`, `folderId`, `lastSyncAt`) are never included in the response.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
    })
    .input(
      v.object({
        contactId: v.pipe(v.string(), v.metadata({ examples: ['690c2b2d4e7e8bcf6985b3d8'] })),
      }),
    )
    .output(v.partial(v.object({ contact: ContactSchema, success: v.boolean() }))),
  postApiV1ContactsCreate: oc
    .route({
      method: 'POST',
      path: '/api/v1/contacts.create',
      tags: ['Contacts'],
      summary: 'Create Contact',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nCreate a local personal contact for the authenticated user. The contact `source` is always `local`. `displayName` is built from `givenName` and optional `surname`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
    })
    .input(
      v.strictObject({
        givenName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            "Enter the contact's given name. Required and must contain a non-whitespace character.",
          ),
        ),
        surname: v.optional(v.pipe(v.string(), v.description("Enter the contact's surname."))),
        companyName: v.optional(
          v.pipe(v.string(), v.description("Enter the contact's company name.")),
        ),
        emails: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.strictObject({ address: v.string(), label: v.optional(v.string()) })),
              v.maxLength(10),
            ),
            v.description('Up to 10 email addresses.'),
          ),
        ),
        phones: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.strictObject({ raw: v.string(), label: v.optional(v.string()) })),
              v.maxLength(10),
            ),
            v.description(
              'Up to 10 phone numbers. When `raw` includes a resolvable country code, the response also includes `e164`.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ contact: ContactSchema, success: v.boolean() }))),
  postApiV1ContactsUpdate: oc
    .route({
      method: 'POST',
      path: '/api/v1/contacts.update',
      tags: ['Contacts'],
      summary: 'Update Contact',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nUpdate a local personal contact owned by the authenticated user. Contacts imported by the <a href=\'https://docs.rocket.chat/docs/microsoft-exchange-integration\' target=\'_blank\'>Microsoft Exchange</a> server-to-server sync cannot be updated and return `404` with `error-contact-not-found`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
    })
    .input(
      v.strictObject({
        contactId: v.pipe(v.string(), v.description('Enter the contact ID to update.')),
        givenName: v.pipe(v.string(), v.description("Enter the contact's given name.")),
        surname: v.optional(
          v.pipe(
            v.string(),
            v.description("Enter the contact's surname. Omit the field to clear it."),
          ),
        ),
        companyName: v.optional(
          v.pipe(v.string(), v.description("Enter the contact's company name.")),
        ),
        emails: v.optional(
          v.pipe(
            v.array(v.strictObject({ address: v.string(), label: v.optional(v.string()) })),
            v.maxLength(10),
          ),
        ),
        phones: v.optional(
          v.pipe(
            v.array(v.strictObject({ raw: v.string(), label: v.optional(v.string()) })),
            v.maxLength(10),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ contact: ContactSchema, success: v.boolean() }))),
  postApiV1ContactsDelete: oc
    .route({
      method: 'POST',
      path: '/api/v1/contacts.delete',
      tags: ['Contacts'],
      summary: 'Delete Contact',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nDelete a local personal contact owned by the authenticated user. Contacts imported by the <a href=\'https://docs.rocket.chat/docs/microsoft-exchange-integration\' target=\'_blank\'>Microsoft Exchange</a> server-to-server sync cannot be deleted here and return `404` with `error-contact-not-found`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
    })
    .input(
      v.strictObject({
        contactId: v.pipe(
          v.string(),
          v.description('Enter the contact ID to delete.'),
          v.metadata({ examples: ['690c2b2d4e7e8bcf6985b3d8'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
  postApiV1ContactsFavorite: oc
    .route({
      method: 'POST',
      path: '/api/v1/contacts.favorite',
      tags: ['Contacts'],
      summary: 'Favorite Contact',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nMark or unmark a personal contact as favorite. Works for local contacts and for Outlook contacts synced with the Microsoft Graph provider. Contacts synced with EWS keep their favorite state in Outlook, so this endpoint returns `404` with `error-contact-not-found` for those contacts.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
    })
    .input(
      v.strictObject({
        contactId: v.pipe(v.string(), v.description('Enter the contact ID.')),
        favorite: v.pipe(
          v.boolean(),
          v.description('Enter `true` to favorite the contact, or `false` to remove the favorite.'),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
  getAvatarContactContactId: oc
    .route({
      method: 'GET',
      path: '/avatar/contact/{contactId}',
      tags: ['Contacts'],
      summary: 'Get Contact Avatar',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nReturn the avatar image for a personal contact. This route sits outside `/api/v1`, like user avatars.\n\nOnly the contact owner can fetch the image. Authenticate with `rc_uid` and `rc_token` as query parameters or cookies. Auth headers are not accepted.\n\nIf the contact has an uploaded avatar, that file is returned. Otherwise Rocket.Chat generates an SVG from the contact\'s `displayName` initials. Unknown contacts and contacts owned by another user return `404`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
    })
    .input(
      v.object({
        contactId: v.string(),
        rc_uid: v.optional(v.string()),
        rc_token: v.optional(v.string()),
        format: v.optional(v.pipe(v.string(), v.metadata({ examples: ['png'] }))),
      }),
    ),
  postApiAppsPublicAppIdIncoming: oc
    .route({
      method: 'POST',
      path: '/api/apps/public/{app-id}/incoming',
      tags: ['Rasa App'],
      summary: 'Close Chat or Perform Handover',
      description:
        'Close a chat session or perform handover. The appropriate endpoint URL including the `appId` for  closing chat or perfoming handover in your workspace is displayed under **App Info > Details > APIs > POST incoming** section of the Rasa app.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|5.0.0     | Added       |',
    })
    .input(
      v.object({
        'app-id': v.string(),
        action: v.pipe(
          v.string(),
          v.description('The action can either be `handover` or `close-chat`. '),
        ),
        sessionId: v.pipe(v.string(), v.description('The ID of the Rasa session.')),
        actionData: v.optional(
          v.partial(
            v.object({
              targetDepartment: v.pipe(v.string(), v.description('The targeted department.')),
            }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ msg: v.string() }))),
  postApiV1VideoConferenceJitsiUpdateTimeout: oc
    .route({
      method: 'POST',
      path: '/api/v1/video-conference/jitsi.update-timeout',
      tags: ['Jitsi App'],
      summary: 'Update Jitsi Timeout',
      description:
        '### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.74.0        | Added       |',
    })
    .input(
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description('The room Id of the room to update the jitsi timeout.'),
        ),
      }),
    )
    .output(v.partial(v.object({ jitsiTimeout: v.string(), success: v.boolean() }))),
  postApiAppsPublicAppIdTemplateMessage: oc
    .route({
      method: 'POST',
      path: '/api/apps/public/{appId}/templateMessage',
      tags: ['WhatsApp'],
      summary: 'Send a WhatsApp Template Message',
      description:
        'Use this endpoint to send WhatsApp template messages directly to specified contacts from your workspace.\n\n1. Click the **Marketplace** icon from the main menu. Select **Explore** from the drop-down menu.\n2. Locate your preferred <a href="https://docs.rocket.chat/docs/whatsapp-apps" target="_blank">WhatsApp App</a>.\n3. Go to *App Info > Details > APIs* and find the `POST templateMessage` section.\n4. Copy the `POST templateMessage` endpoint URL for your WhatsApp app from the provided curl example. This URL includes the required `appId`. Send a template message request using this URL as the endpoint.\n\nBefore sending template messages from Rocket.Chat through any <a href="https://docs.rocket.chat/docs/whatsapp-apps" target="_blank">WhatsApp App</a>, ensure that you have set up the templates in respective WhatsApp provider account. Refer to the official guide for details on <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#set-up-template-messages-on-whatsapp" target="_blank">configuring template messages for each WhatsApp app</a>.',
    })
    .input(
      v.object({
        appId: v.string(),
        phoneNumbers: v.pipe(
          v.array(v.string()),
          v.description(
            'Recipient WhatsApp IDs where you want to send the template message. You can validate a WhatsApp id from <a href="https://developers.facebook.com/docs/whatsapp/on-premises/reference/contacts" target="_blank">here</a>.',
          ),
        ),
        connectedWhatsAppNo: v.pipe(
          v.string(),
          v.description(
            'The WhatsApp Number from which you want to send this template message. The WhatsApp number connected to your workspace via the app.',
          ),
        ),
        targetAgent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Username of the agent you want to transfer the chat to when the WhatsApp user replies.',
            ),
          ),
        ),
        targetDepartment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Department name or ID where you want to transfer the chat to when the WhatsApp user replies.',
            ),
          ),
        ),
        template: v.pipe(
          v.partial(
            v.object({
              namespace: v.string(),
              name: v.string(),
              language: v.partial(v.object({ code: v.string(), policy: v.string() })),
              components: v.array(
                v.partial(
                  v.object({
                    type: v.string(),
                    parameters: v.array(
                      v.partial(v.object({ type: v.string(), text: v.string() })),
                    ),
                  }),
                ),
              ),
            }),
          ),
          v.description(
            'Provide the details of the template message you want to send. The structure of the template object may differ depending on the template defined within your WhatsApp provider account. For further clarification, refer to the official guide on <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#api-endpoint" target="_blank">sending template messages via API in Rocket.Chat</a>. The example template object provided here is based on the configuration outlined in the official guide for the <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#whatsapp-cloud" target="_blank">WhatsApp Cloud App</a>.\n\nIf your template message includes parameters, make sure to replace all of them with the appropriate information before sending. Failure to do so may lead to an error.',
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
}
