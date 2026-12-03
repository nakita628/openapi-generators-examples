import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AllowedNodeAttributesSchema,
  AwsExternalIdSchema,
  ConfigurationAuditLogSchema,
  ContactSchema,
  CreateOrganizationTailnetResponseSchema,
  DescriptionSchema,
  DeviceInviteSchema,
  DevicePostureAttributesSchema,
  DeviceRoutesSchema,
  DeviceSchema,
  DnsConfigurationPreferencesSchema,
  DnsConfigurationResolverSchema,
  DnsConfigurationSchema,
  DnsPreferencesSchema,
  DnsSearchPathsSchema,
  KeyCapabilitiesSchema,
  KeySchema,
  ListOrganizationTailnetsResponseSchema,
  LogTypeSchema,
  LogstreamEndpointConfigurationSchema,
  LogstreamEndpointPublishingStatusSchema,
  NameSchema,
  NetworkFlowLogSchema,
  OAuthAppSchema,
  PostureIntegrationSchema,
  ProviderTypeSchema,
  RedirectURIsSchema,
  ScopesSchema,
  ServiceHostInfoSchema,
  SplitDnsSchema,
  SubscriptionsSchema,
  TailnetSettingsSchema,
  UserInviteSchema,
  UserSchema,
  VIPServiceApprovalSchema,
  VIPServiceInfoSchema,
  WebhookSchema,
} from './components'

export const contract = {
  getTailnetTailnetDevices: oc
    .route({
      method: 'GET',
      path: '/tailnet/{tailnet}/devices',
      tags: ['Devices'],
      summary: 'List tailnet devices',
      description: 'Lists the devices in a tailnet.\n\nOAuth Scope: `devices:core:read`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        fields: v.optional(
          v.pipe(v.picklist(['all', 'default']), v.metadata({ examples: ['all'] })),
        ),
        '<field>=<value> filters': v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ devices: v.array(DeviceSchema) }))),
  deleteTailnetTailnet: oc
    .route({
      method: 'DELETE',
      path: '/tailnet/{tailnet}',
      tags: ['Organizations'],
      summary: 'Delete a tailnet',
      description:
        'Delete the specified tailnet and all of its users, devices, and configuration.\n\n[API-only tailnets](https://tailscale.com/docs/features/tailnet-creation-api) can be deleted using an access\ntoken for the tailnet being deleted. You can get a tailnet-specific access token by exchanging either the OAuth\nclient credentials returned when the tailnet was created or an OAuth client from the creating tailnet that has\nthe `all` scope.\n\nOAuth Scope: `all`.\n',
      successDescription: 'Successful operation.',
    })
    .input(v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) })),
  patchTailnetTailnetDeviceAttributes: oc
    .route({
      method: 'PATCH',
      path: '/tailnet/{tailnet}/device-attributes',
      tags: ['Devices'],
      summary: 'Batch update custom device posture attributes',
      description:
        'Batch updates posture attributes across devices in a tailnet.\n\nThis endpoint uses [JSON Merge Patch](https://datatracker.ietf.org/doc/html/rfc7396) semantics.\nSpecifying `null` for an attribute will delete that attribute.\n\nAttributes must be in the `custom:` namespace.\n\nOAuth Scope: `devices:posture_attributes`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        nodes: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.record(
                  v.string(),
                  v.pipe(
                    v.union([
                      v.object({
                        value: v.pipe(
                          v.union([v.string(), v.number(), v.boolean()]),
                          v.description('Attribute value.\n'),
                        ),
                        expiry: v.optional(
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description(
                              'Optional expiry time for the attribute.\nIf set, Tailscale automatically removes the attribute within\na few minutes after the specified time.\n',
                            ),
                          ),
                        ),
                      }),
                      v.null(),
                    ]),
                    v.description(
                      'Attribute configuration with value and optional expiry, or `null` to delete the attribute.\n',
                    ),
                  ),
                ),
                v.description(
                  'A mapping of attribute name → attribute configuration for this device.\n',
                ),
              ),
            ),
            v.description('A mapping of deviceId → posture attributes.\n'),
          ),
        ),
        comment: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(200)),
            v.description(
              'An optional comment indicating why attributes are being set,\nwhich will be added to the audit log.\n',
            ),
          ),
        ),
      }),
    )
    .output(v.null()),
  getDeviceDeviceId: oc
    .route({
      method: 'GET',
      path: '/device/{deviceId}',
      tags: ['Devices'],
      summary: 'Get a device',
      description:
        'Retrieve the details for the specified device.\n\nOAuth Scope: `devices:core:read`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        deviceId: v.string(),
        fields: v.optional(
          v.pipe(v.picklist(['all', 'default']), v.metadata({ examples: ['all'] })),
        ),
      }),
    )
    .output(DeviceSchema),
  deleteDeviceDeviceId: oc
    .route({
      method: 'DELETE',
      path: '/device/{deviceId}',
      tags: ['Devices'],
      summary: 'Delete a device',
      description:
        "Deletes the device from its tailnet.\nThe device must belong to the requesting user's tailnet.\nDeleting devices shared with the tailnet is not supported.\n\nOAuth Scope: `devices:core`.\n",
      successDescription: 'Successful operation.',
    })
    .input(v.object({ deviceId: v.string() })),
  postDeviceDeviceIdExpire: oc
    .route({
      method: 'POST',
      path: '/device/{deviceId}/expire',
      tags: ['Devices'],
      summary: "Expire a device's key",
      description:
        "Mark a device's node key as expired.\nThis will require the device to re-authenticate in order to connect to the tailnet.\nThe device must belong to the requesting user's tailnet.\n\nOAuth Scope: `devices:core`.\n",
      successDescription: 'Successful operation.',
    })
    .input(v.object({ deviceId: v.string() })),
  getDeviceDeviceIdRoutes: oc
    .route({
      method: 'GET',
      path: '/device/{deviceId}/routes',
      tags: ['Devices'],
      summary: 'List device routes',
      description:
        'Retrieve the list of subnet routes that a device is advertising,\nas well as those that are enabled for it.\n\nRoutes must be both advertised and enabled for a device to act as a subnet router or exit node.\nIf a device has advertised routes, they are not exposed to traffic until they are enabled.\nConversely, if routes are enabled before they are advertised, they are not available for routing until the device in question has advertised them.\n\nLearn more about [subnet routers](/docs/features/subnet-routers) and [exit nodes](/docs/features/exit-nodes).\n\nOAuth Scope: `devices:routes:read`.\n',
      successDescription: 'Successful operation.',
    })
    .input(v.object({ deviceId: v.string() }))
    .output(DeviceRoutesSchema),
  postDeviceDeviceIdRoutes: oc
    .route({
      method: 'POST',
      path: '/device/{deviceId}/routes',
      tags: ['Devices'],
      summary: 'Set device routes',
      description:
        "Set a device's enabled subnet routes by replacing the existing list of subnet routes with the supplied parameters.\n[Advertised routes](/docs/features/subnet-routers#advertise-subnet-routes) cannot be set through the API, since they must be set directly on the device.\n\nRoutes must be both advertised and enabled for a device to act as a subnet router or exit node.\nIf a device has advertised routes, they are not exposed to traffic until they are enabled.\nConversely, if routes are enabled before they are advertised, they are not available for routing until the device in question has advertised them.\n\nLearn more about [subnet routers](/docs/features/subnet-routers) and [exit nodes](/docs/features/exit-nodes).\n\nOAuth Scope: `devices:routes`.\n",
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        deviceId: v.string(),
        routes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The new list of enabled subnet routes.\n'),
            v.metadata({ examples: [['10.0.0.0/16', '192.168.1.0/24']] }),
          ),
        ),
      }),
    )
    .output(DeviceRoutesSchema),
  postDeviceDeviceIdAuthorized: oc
    .route({
      method: 'POST',
      path: '/device/{deviceId}/authorized',
      tags: ['Devices'],
      summary: 'Authorize device',
      description:
        'This call marks a device as authorized or revokes its authorization for tailnets where device authorization is required,\naccording to the authorized field in the payload.\n\nOAuth Scope: `devices:core`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        deviceId: v.string(),
        authorized: v.pipe(
          v.boolean(),
          v.description(
            '- If `true`, authorize a new device or re-authorize a previously deauthorized device.\n- If `false`, deauthorize an authorized device.\n',
          ),
        ),
      }),
    ),
  postDeviceDeviceIdName: oc
    .route({
      method: 'POST',
      path: '/device/{deviceId}/name',
      tags: ['Devices'],
      summary: 'Set device name',
      description:
        'When a device is added to a tailnet, its Tailscale [device name](https://tailscale.com/docs/concepts/machine-names) (also sometimes referred to as machine name) is generated from its OS hostname.\nThe device name is the canonical name for the device on your tailnet.\n\nDevice name changes immediately get propogated through your tailnet, so be aware that any existing [Magic DNS](https://tailscale.com/docs/features/magicdns) URLs using the old name will no longer work.\n\nOAuth Scope: `devices:core`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        deviceId: v.string(),
        name: v.pipe(
          v.string(),
          v.description(
            'The new name for the device.\n\nThis can be provided as either the fully qualified domain name for the device (e.g. "nodename.your-domain.ts.net")\nor just the base name (e.g. "nodename").\n\nIf `name` is unset or provided empty, the device\'s name is reset to be\ngenerated from its OS hostname.\n',
          ),
          v.metadata({ examples: ['dev-server'] }),
        ),
      }),
    ),
  postDeviceDeviceIdTags: oc
    .route({
      method: 'POST',
      path: '/device/{deviceId}/tags',
      tags: ['Devices'],
      summary: 'Set device tags',
      description:
        'Tags let you assign an identity to a device that is separate from human users, and use that identity as part of an ACL to restrict access.\nTags are similar to role accounts, but more flexible.\n\nTags are created in the tailnet policy file by defining the tag and an owner of the tag.\nOnce a device is tagged, the tag is the owner of that device.\nA single node can have multiple tags assigned.\n\nConsult the policy file for your tailnet in the [admin console](https://login.tailscale.com/admin/acls) for the list of tags that have been created for your tailnet.\nLearn more about [tags](https://tailscale.com/docs/features/tags).\n\nOAuth Scope: `devices:core`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        deviceId: v.string(),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The new list of tags for the device.\n'),
            v.metadata({ examples: [['tag:foo', 'tag:bar']] }),
          ),
        ),
      }),
    ),
  postDeviceDeviceIdKey: oc
    .route({
      method: 'POST',
      path: '/device/{deviceId}/key',
      tags: ['Devices'],
      summary: 'Update device key',
      description:
        "When a device is added to a tailnet, its key expiry is set according to the tailnet's key expiry setting.\nIf the key is not refreshed and expires, the device can no longer communicate with other devices in the tailnet.\n\nOAuth Scope: `devices:core`.\n",
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        deviceId: v.string(),
        keyExpiryDisabled: v.pipe(
          v.boolean(),
          v.description(
            "- If `true`, disable the device's key expiry. The original key expiry time is still maintained. Upon re-enabling, the key will expire at that original time.\n- If `false`, enable the device's key expiry. Sets the key to expire at the original expiry time prior to disabling. The key may already have expired. In that case, the device must be re-authenticated.\n",
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
  postDeviceDeviceIdIp: oc
    .route({
      method: 'POST',
      path: '/device/{deviceId}/ip',
      tags: ['Devices'],
      summary: 'Set device IPv4 address',
      description:
        'When a device is added to a tailnet, its Tailscale IPv4 address is set at random either from the CGNAT range,\nor a subset of the CGNAT range specified by an [ip pool](https://tailscale.com/docs/reference/ip-pool).\nThis endpoint can be used to replace the existing IPv4 address with a specific value.\n\nThis action will break any existing connections to this machine.\nYou will need to reconnect to this machine using the new IP address.\nYou may also need to flush your DNS cache.\n\nOAuth Scope: `devices:core`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        deviceId: v.string(),
        ipv4: v.pipe(
          v.string(),
          v.description('The new IPv4 address for the device.\n'),
          v.metadata({ examples: ['100.80.0.1'] }),
        ),
      }),
    ),
  getDeviceDeviceIdAttributes: oc
    .route({
      method: 'GET',
      path: '/device/{deviceId}/attributes',
      tags: ['Devices'],
      summary: 'Get device posture attributes',
      description:
        'Retrieve all posture attributes for the specified device.\nThis returns a JSON object of all the key-value pairs of posture attributes for the device.\n\nOAuth Scope: `devices:posture_attributes:read`.\n',
      successDescription: 'Successful operation.',
    })
    .input(v.object({ deviceId: v.string() }))
    .output(DevicePostureAttributesSchema),
  postDeviceDeviceIdAttributesAttributeKey: oc
    .route({
      method: 'POST',
      path: '/device/{deviceId}/attributes/{attributeKey}',
      tags: ['Devices'],
      summary: 'Set custom device posture attributes',
      description:
        'Create or update a custom posture attribute on the specified device.\nUser-managed attributes must be in the custom namespace,\nwhich is indicated by prefixing the attribute key with `custom:`.\n\nOAuth Scope: `devices:posture_attributes`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        deviceId: v.string(),
        attributeKey: v.pipe(v.string(), v.maxCodePoints(128)),
        value: v.optional(
          v.pipe(
            v.union([v.string(), v.number(), v.boolean()]),
            v.description(
              'A value can be either a string, number or boolean.\n\nA string value can have a maximum length of 50 characters,\nand can only contain letters, numbers, underscores, and periods.\n\nA number value is an integer and must be a JSON safe number (up to 2^53 - 1).\n',
            ),
            v.metadata({ examples: ['my_value'] }),
          ),
        ),
        expiry: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'An optional expiry time for a given posture attribute. If set, Tailscale\nwill automatically remove the attribute within a few minutes after the specified\ntime.\n',
            ),
            v.metadata({ examples: ['2022-12-01T05:23:30Z'] }),
          ),
        ),
        comment: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(200)),
            v.description(
              'An optional comment indicating a reason why an attribute is set,\nwhich will be added to the audit log.\n',
            ),
          ),
        ),
      }),
    )
    .output(DevicePostureAttributesSchema),
  deleteDeviceDeviceIdAttributesAttributeKey: oc
    .route({
      method: 'DELETE',
      path: '/device/{deviceId}/attributes/{attributeKey}',
      tags: ['Devices'],
      summary: 'Delete custom device posture attributes',
      description:
        'Delete a posture attribute from the specified device.\nThis is only applicable to user-managed posture attributes in the custom namespace,\nwhich is indicated by prefixing the attribute key with `custom:`.\n\nOAuth Scope: `devices:posture_attributes`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({ deviceId: v.string(), attributeKey: v.pipe(v.string(), v.maxCodePoints(128)) }),
    ),
  getDeviceDeviceIdDeviceInvites: oc
    .route({
      method: 'GET',
      path: '/device/{deviceId}/device-invites',
      tags: ['DeviceInvites'],
      summary: 'List device invites',
      description: 'List all share invites for a device.\n\nOAuth Scope: `device_invites:read`.\n',
      successDescription: 'Successful operation.',
    })
    .input(v.object({ deviceId: v.string() }))
    .output(
      v.pipe(
        v.array(DeviceInviteSchema),
        v.metadata({
          examples: [
            [
              {
                id: '12345',
                created: '2024-05-08T20:19:51.777861756Z',
                tailnetId: 59954,
                deviceId: 11055,
                sharerId: 22011,
                allowExitNode: true,
                email: 'user@example.com',
                lastEmailSentAt: '2024-05-08T20:19:51.777861756Z',
                inviteUrl: 'https://login.tailscale.com/admin/invite/<code>',
                accepted: false,
              },
              {
                id: '12346',
                created: '2024-04-03T21:38:49.333829261Z',
                tailnetId: 59954,
                deviceId: 11055,
                sharerId: 22012,
                inviteUrl: 'https://login.tailscale.com/admin/invite/<code>',
                accepted: true,
                acceptedBy: { id: 33223, loginName: 'someone@example.com', profilePicUrl: '' },
              },
            ],
          ],
        }),
      ),
    ),
  postDeviceDeviceIdDeviceInvites: oc
    .route({
      method: 'POST',
      path: '/device/{deviceId}/device-invites',
      tags: ['DeviceInvites'],
      summary: 'Create device invites',
      description:
        'Create new share invites for a device.\n\nNote that device invites cannot be created using an API access token generated from an OAuth client as the shared device is scoped to a user.\n',
      successDescription: 'Successful operation.',
    })
    .input(v.object({ deviceId: v.string() }))
    .output(
      v.pipe(
        v.array(DeviceInviteSchema),
        v.metadata({
          examples: [
            [
              {
                id: '12345',
                created: '2024-05-08T20:19:51.777861756Z',
                tailnetId: 59954,
                deviceId: 11055,
                sharerId: 22011,
                allowExitNode: true,
                email: 'user@example.com',
                lastEmailSentAt: '2024-05-08T20:19:51.777861756Z',
                inviteUrl: 'https://login.tailscale.com/admin/invite/<code>',
                accepted: false,
              },
              {
                id: '12346',
                created: '2024-04-03T21:38:49.333829261Z',
                tailnetId: 59954,
                deviceId: 11055,
                sharerId: 22012,
                inviteUrl: 'https://login.tailscale.com/admin/invite/<code>',
                accepted: false,
              },
            ],
          ],
        }),
      ),
    ),
  getTailnetTailnetUserInvites: oc
    .route({
      method: 'GET',
      path: '/tailnet/{tailnet}/user-invites',
      tags: ['UserInvites'],
      summary: 'List user invites',
      description: 'List all open (not yet accepted) user invites to the tailnet.',
      successDescription: 'Successful operation.',
    })
    .input(v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(
      v.pipe(
        v.array(UserInviteSchema),
        v.metadata({
          examples: [
            [
              {
                id: '29214',
                role: 'admin',
                tailnetId: 12345,
                inviterId: 34567,
                email: 'user@example.com',
                lastEmailSentAt: '2024-05-09T16:23:26.91778771Z',
                inviteUrl: 'https://login.tailscale.com/uinv/<code>',
              },
              {
                id: '29215',
                role: 'admin',
                tailnetId: 12345,
                inviterId: 34567,
                email: 'someoneelse@example.com',
                lastEmailSentAt: '2024-05-09T17:23:30.91778771Z',
                inviteUrl: 'https://login.tailscale.com/uinv/<code>',
              },
            ],
          ],
        }),
      ),
    ),
  postTailnetTailnetUserInvites: oc
    .route({
      method: 'POST',
      path: '/tailnet/{tailnet}/user-invites',
      tags: ['UserInvites'],
      summary: 'Create user invites',
      description:
        'Create, and optionally email out, new user invites to join the tailnet.\n\n> ⓘ Only permitted for user-owned keys, because invites require an inviting user.\n',
      successDescription: 'Successful operation.',
    })
    .input(v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(
      v.pipe(
        v.array(UserInviteSchema),
        v.metadata({
          examples: [
            [
              {
                id: '29214',
                role: 'admin',
                tailnetId: 12345,
                inviterId: 34567,
                email: 'user@example.com',
                lastEmailSentAt: '2024-05-09T16:23:26.91778771Z',
                inviteUrl: 'https://login.tailscale.com/uinv/<code>',
              },
            ],
          ],
        }),
      ),
    ),
  getUserInvitesUserInviteId: oc
    .route({
      method: 'GET',
      path: '/user-invites/{userInviteId}',
      tags: ['UserInvites'],
      summary: 'Get a user invite',
      description: 'Retrieve a specific user invite.\n',
      successDescription: 'Successful operation.',
    })
    .input(v.object({ userInviteId: v.string() }))
    .output(UserInviteSchema),
  deleteUserInvitesUserInviteId: oc
    .route({
      method: 'DELETE',
      path: '/user-invites/{userInviteId}',
      tags: ['UserInvites'],
      summary: 'Delete a user invite',
      description:
        'Deletes a specific user invite.\n\n> ⓘ Only permitted for user-owned keys, because invites require an inviting user.\n',
      successDescription: 'Successful operation.',
    })
    .input(v.object({ userInviteId: v.string() })),
  postUserInvitesUserInviteIdResend: oc
    .route({
      method: 'POST',
      path: '/user-invites/{userInviteId}/resend',
      tags: ['UserInvites'],
      summary: 'Resend a user invite',
      description:
        'Resend a user invite by email. You can only use this if the specified invite\nwas originally created with an email specified.\nRefer to [creating user invites for a tailnet](#tag/userinvites/post/tailnet/{tailnet}/user-invites).\n\nNote: Invite resends are rate limited to one per minute.\n\n> ⓘ Only permitted for user-owned keys, because invites require an inviting user.\n',
      successDescription: 'Successful operation.',
    })
    .input(v.object({ userInviteId: v.string() })),
  getDeviceInvitesDeviceInviteId: oc
    .route({
      method: 'GET',
      path: '/device-invites/{deviceInviteId}',
      tags: ['DeviceInvites'],
      summary: 'Get a device invite',
      description: 'Retrieve a specific device invite.\n\nOAuth Scope: `device_invites:read`.\n',
      successDescription: 'Successful operation.',
    })
    .input(v.object({ deviceInviteId: v.string() }))
    .output(DeviceInviteSchema),
  deleteDeviceInvitesDeviceInviteId: oc
    .route({
      method: 'DELETE',
      path: '/device-invites/{deviceInviteId}',
      tags: ['DeviceInvites'],
      summary: 'Delete a device invite',
      description: 'Delete a specific device invite.\n\nOAuth Scope: `device_invites`.\n',
      successDescription: 'Successful operation.',
    })
    .input(v.object({ deviceInviteId: v.string() })),
  postDeviceInvitesDeviceInviteIdResend: oc
    .route({
      method: 'POST',
      path: '/device-invites/{deviceInviteId}/resend',
      tags: ['DeviceInvites'],
      summary: 'Resend a device invite',
      description:
        'Resend a device invite by email. You can only use this if the specified invite\nwas originally created with an email specified.\nRefer to [creating device invites for a device](#tag/deviceinvites/post/device/{deviceId}/device-invites).\n\nNote: Invite resends are rate limited to one per minute.\n\nNote that device invites cannot be resent using an API access token generated from an OAuth client as the shared device is scoped to a user.\n',
      successDescription: 'Successful operation.',
    })
    .input(v.object({ deviceInviteId: v.string() })),
  postDeviceInvitesAccept: oc
    .route({
      method: 'POST',
      path: '/device-invites/-/accept',
      tags: ['DeviceInvites'],
      summary: 'Accept a device invite',
      description:
        "Accepts the invitation to share a device into the requesting user's tailnet.\n\nNote that device invites cannot be accepted using an API access token generated from an OAuth client as the shared device is scoped to a user.\n",
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        invite: v.pipe(
          v.string(),
          v.description(
            'The URL of the invite (in the form `https://login.tailscale.com/admin/invite/{code}`) or the `{code}` component of the URL.\n',
          ),
          v.metadata({ examples: ['https://login.tailscale.com/admin/invite/xxxxxx'] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          device: v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The `nodeId` for the device.\n'),
                  v.metadata({ examples: ['12346'] }),
                ),
                os: v.pipe(
                  v.string(),
                  v.description('The operating system that the device is running.\n'),
                  v.metadata({ examples: ['iOS'] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('The name of the device.\n'),
                  v.metadata({ examples: ['my-phone'] }),
                ),
                fqdn: v.pipe(
                  v.string(),
                  v.description(
                    'The MagicDNS name of the device.\nLearn more about MagicDNS at https://tailscale.com/docs/features/magicdns.\n',
                  ),
                  v.metadata({ examples: ['my-phone.something.ts.net'] }),
                ),
                ipv4: v.pipe(
                  v.string(),
                  v.description('The IPv4 address of the device.\n'),
                  v.metadata({ examples: ['100.x.y.z'] }),
                ),
                ipv6: v.pipe(
                  v.string(),
                  v.description('The IPv6 address of the device.\n'),
                  v.metadata({ examples: ['fd7a:115c:x::y:z'] }),
                ),
                includeExitNode: v.pipe(
                  v.boolean(),
                  v.description(
                    'Specifies whether the invited user is able to use the\ndevice as an exit node when the device is advertising as one.\n',
                  ),
                  v.metadata({ examples: [false] }),
                ),
              }),
            ),
            v.description('Information about the device being shared.\n'),
          ),
          sharer: v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The ID of the user who created the share invite.\n'),
                  v.metadata({ examples: ['22012'] }),
                ),
                displayName: v.pipe(
                  v.string(),
                  v.description('The display name of the user who created the share invite.\n'),
                  v.metadata({ examples: ['Some User'] }),
                ),
                loginName: v.pipe(
                  v.string(),
                  v.description('The email address of the user who created the share invite.\n'),
                  v.metadata({ examples: ['someuser@example.com'] }),
                ),
                profilePicURL: v.pipe(
                  v.string(),
                  v.description('The profile pic URL for the user who created the share invite.\n'),
                  v.metadata({ examples: [''] }),
                ),
              }),
            ),
            v.description('The user who create the device share invite.\n'),
          ),
          acceptedBy: v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The ID of the user who accepted the share invite.\n'),
                  v.metadata({ examples: ['33233'] }),
                ),
                displayName: v.pipe(
                  v.string(),
                  v.description('The display name of the user who accepted the share invite.\n'),
                  v.metadata({ examples: ['Another User'] }),
                ),
                loginName: v.pipe(
                  v.string(),
                  v.description('The email address of the user who accepted the share invite.\n'),
                  v.metadata({ examples: ['anotheruser@example2.com'] }),
                ),
                profilePicURL: v.pipe(
                  v.string(),
                  v.description(
                    'The profile pic URL for the user who accepted the share invite.\n',
                  ),
                  v.metadata({ examples: [''] }),
                ),
              }),
            ),
            v.description('The user accepting the device share invite.\n'),
          ),
        }),
      ),
    ),
  getTailnetTailnetLoggingConfiguration: oc
    .route({
      method: 'GET',
      path: '/tailnet/{tailnet}/logging/configuration',
      tags: ['Logging'],
      summary: 'List configuration audit logs',
      description:
        'List all configuration audit logs for a tailnet.\n\nOAuth Scope: `logs:configuration:read`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        start: v.pipe(v.string(), v.metadata({ examples: ['2023-12-19T16:39:57-08:00'] })),
        end: v.pipe(v.string(), v.metadata({ examples: ['2023-12-22T02:15:23-08:00'] })),
        actor: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['uc4p8fRHvJ11DEVEL', '~bob']] }),
          ),
        ),
        target: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['mytarget1', 'sometarget2']] }),
          ),
        ),
        event: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'ADMIN_CONSOLE.LOGIN',
                  'ADMIN_CONSOLE.LOGOUT',
                  'API_KEY.CREATE',
                  'API_KEY.EXPIRED',
                  'API_KEY.REVOKE',
                  'BILLING.CANCEL.SUBSCRIPTION',
                  'BILLING.CREATE.SUBSCRIPTION',
                  'BILLING.UPDATE.ADDRESS',
                  'BILLING.UPDATE.BILLING_OWNER',
                  'BILLING.UPDATE.EMAIL',
                  'BILLING.UPDATE.PAYMENT_INFO',
                  'BILLING.UPDATE.STRIPE_CUSTOMER_ID',
                  'BILLING.UPDATE.SUBSCRIPTION',
                  'FAILED_REQUEST.UPDATE',
                  'GROUP.PUSH_GROUP.ATTRIBUTES',
                  'GROUP.UPDATE.USER_ROLE',
                  'INVITE.ACCEPT.FEATURE',
                  'INVITE.ACCEPT.NODE_SHARE',
                  'INVITE.ACCEPT.TAILNET_INVITE',
                  'INVITE.CREATE.FEATURE',
                  'INVITE.CREATE.NODE_SHARE',
                  'INVITE.CREATE.TAILNET_INVITE',
                  'INVITE.DELETE.NODE_SHARE',
                  'INVITE.DELETE.TAILNET_INVITE',
                  'INVITE.RESEND.NODE_SHARE',
                  'INVITE.RESEND.TAILNET_INVITE',
                  'NODE.APPROVE',
                  'NODE.CREATE',
                  'NODE.CREATE.ATTRIBUTES',
                  'NODE.DELETE',
                  'NODE.DELETE.ATTRIBUTES',
                  'NODE.DISABLE.KEY_EXPIRY',
                  'NODE.DISCONNECT_NODE.CLIENT_LOG',
                  'NODE.ENABLE.KEY_EXPIRY',
                  'NODE.EXPIRED.KEY_EXPIRY_TIME',
                  'NODE.LOGIN',
                  'NODE.LOGOUT',
                  'NODE.REVOKE',
                  'NODE.UPDATE.ACL_TAGS',
                  'NODE.UPDATE.ALLOWED_IPS',
                  'NODE.UPDATE.ATTRIBUTES',
                  'NODE.UPDATE.AUTO_APPROVED_ROUTES',
                  'NODE.UPDATE.EXIT_NODE',
                  'NODE.UPDATE.KEY_EXPIRY_TIME',
                  'NODE.UPDATE.MACHINE_NAME',
                  'NODE.UPDATE.POSTURE_IDENTITY',
                  'NODE.UPDATE.TKA',
                  'SHARE.CREATE',
                  'SHARE.DELETE',
                  'SHARE.UPDATE',
                  'TAILNET.ACCEPT.FEATURE',
                  'TAILNET.CREATE',
                  'TAILNET.CREATE.LOGSTREAM_ENDPOINT',
                  'TAILNET.CREATE.POSTURE_INTEGRATION',
                  'TAILNET.CREATE.TKA',
                  'TAILNET.DELETE.LOGSTREAM_ENDPOINT',
                  'TAILNET.DELETE.POSTURE_INTEGRATION',
                  'TAILNET.DELETE.TKA',
                  'TAILNET.DISABLE.COLLECT_POSTURE_IDENTITY',
                  'TAILNET.DISABLE.COLLECT_SERVICES',
                  'TAILNET.DISABLE.FILE_SHARING',
                  'TAILNET.DISABLE.GEOSTEERING',
                  'TAILNET.DISABLE.HTTPS',
                  'TAILNET.DISABLE.LOG_EXIT_FLOWS',
                  'TAILNET.DISABLE.MACHINE_APPROVAL_NEEDED',
                  'TAILNET.DISABLE.MAGIC_DNS',
                  'TAILNET.DISABLE.MULLVAD_VPN',
                  'TAILNET.DISABLE.NETWORK_FLOW_LOGGING',
                  'TAILNET.DISABLE.SCIM',
                  'TAILNET.DISABLE.TKA',
                  'TAILNET.DISABLE.USER_APPROVAL_REQUIRED',
                  'TAILNET.ENABLE.COLLECT_POSTURE_IDENTITY',
                  'TAILNET.ENABLE.COLLECT_SERVICES',
                  'TAILNET.ENABLE.FILE_SHARING',
                  'TAILNET.ENABLE.GEOSTEERING',
                  'TAILNET.ENABLE.HTTPS',
                  'TAILNET.ENABLE.LOG_EXIT_FLOWS',
                  'TAILNET.ENABLE.MACHINE_APPROVAL_NEEDED',
                  'TAILNET.ENABLE.MAGIC_DNS',
                  'TAILNET.ENABLE.MULLVAD_VPN',
                  'TAILNET.ENABLE.NETWORK_FLOW_LOGGING',
                  'TAILNET.ENABLE.SCIM',
                  'TAILNET.ENABLE.TKA',
                  'TAILNET.ENABLE.USER_APPROVAL_REQUIRED',
                  'TAILNET.JOIN',
                  'TAILNET.JOIN_WAITLIST.FEATURE',
                  'TAILNET.LEAVE',
                  'TAILNET.UPDATE.ACCOUNT_EMAIL',
                  'TAILNET.UPDATE.ACL',
                  'TAILNET.UPDATE.DNS_CONFIG',
                  'TAILNET.UPDATE.LOGSTREAM_ENDPOINT',
                  'TAILNET.UPDATE.MAX_KEY_DURATION',
                  'TAILNET.UPDATE.POSTURE_INTEGRATION',
                  'TAILNET.UPDATE.ROUTE_SELECTION',
                  'TAILNET.UPDATE.SECURITY_EMAIL',
                  'TAILNET.UPDATE.SUPPORT_EMAIL',
                  'TAILNET.UPDATE.TCD',
                  'TAILNET.UPDATE.TKA',
                  'TAILNET.VERIFY.ACCOUNT_EMAIL',
                  'TAILNET.VERIFY.SECURITY_EMAIL',
                  'TAILNET.VERIFY.SUPPORT_EMAIL',
                  'USER.APPROVE',
                  'USER.CREATE',
                  'USER.DELETE',
                  'USER.INVITE',
                  'USER.PUSH_USER.ATTRIBUTES',
                  'USER.RESEND.TAILNET_INVITE',
                  'USER.RESTORE',
                  'USER.RESTORE_GLOBAL',
                  'USER.SUSPEND',
                  'USER.SUSPEND_GLOBAL',
                  'USER.UPDATE.USER_ROLE',
                  'WEBHOOK_ENDPOINT.CREATE',
                  'WEBHOOK_ENDPOINT.DELETE',
                  'WEBHOOK_ENDPOINT.UPDATE.SECRET',
                  'WEBHOOK_ENDPOINT.UPDATE.SUBSCRIBED_EVENTS',
                  'WEB_INTERFACE.LOGIN',
                  'WEB_INTERFACE.LOGOUT',
                  'PAM_CONNECTOR.CREATE',
                  'PAM_CONNECTOR.CREATE.ACCESS_TOKEN',
                  'PAM_CONNECTOR.DELETE',
                  'PAM_CONNECTOR.DISABLE.ACCESS_TOKEN',
                  'PAM_CONNECTOR.UPDATE',
                  'PAM_SERVICE.CREATE',
                  'PAM_SERVICE.DELETE',
                  'PAM_SERVICE.UPDATE',
                  'PAM_SERVICE_ACCOUNT.CREATE',
                  'PAM_SERVICE_ACCOUNT.CREATE.ACCESS_TOKEN',
                  'PAM_SERVICE_ACCOUNT.DELETE',
                  'PAM_SERVICE_ACCOUNT.UPDATE',
                  'PAM_SETTINGS.CREATE.CUSTOM_DOMAIN',
                  'PAM_SETTINGS.CREATE.NOTIFICATION',
                  'PAM_SETTINGS.CREATE.RECORDING_STORAGE',
                  'PAM_SETTINGS.DELETE.CUSTOM_DOMAIN',
                  'PAM_SETTINGS.DELETE.NOTIFICATION',
                  'PAM_SETTINGS.DELETE.RECORDING_STORAGE',
                  'PAM_SETTINGS.UPDATE',
                  'PAM_SETTINGS.UPDATE.CUSTOM_DOMAIN',
                  'PAM_SETTINGS.UPDATE.NOTIFICATION',
                  'PAM_SETTINGS.UPDATE.SETUP_WIZARD',
                ]),
              ),
            ),
            v.metadata({ examples: [['USER.CREATE', 'NODE.CREATE']] }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            version: v.pipe(
              v.string(),
              v.description('Version of audit logs response.'),
              v.metadata({ examples: ['1.1'] }),
            ),
            tailnet: v.pipe(
              v.string(),
              v.description('The tailnet on which the logged configuration changes were made.'),
              v.metadata({ examples: ['example.com'] }),
            ),
            logs: v.pipe(
              v.array(ConfigurationAuditLogSchema),
              v.description('Matching log entries, ordered chronologically.'),
            ),
          }),
        ),
        v.description(
          "A structured response for all of a Tailnet's audit logs over a period of time.",
        ),
      ),
    ),
  getTailnetTailnetLoggingNetwork: oc
    .route({
      method: 'GET',
      path: '/tailnet/{tailnet}/logging/network',
      tags: ['Logging'],
      summary: 'List network flow logs',
      description:
        'List all network flow logs for a tailnet.\n\nOAuth Scope: `logs:network:read`.\n',
      successDescription:
        'Successful operation. The `logs` field contains an array of [NetworkFlowLog](#model/networkflowlog) objects.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        start: v.pipe(v.string(), v.metadata({ examples: ['2023-12-19T16:39:57-08:00'] })),
        end: v.pipe(v.string(), v.metadata({ examples: ['2023-12-22T02:15:23-08:00'] })),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            logs: v.pipe(
              v.array(NetworkFlowLogSchema),
              v.description('Matching log entries, ordered chronologically.'),
            ),
          }),
        ),
        v.description(
          "A structured response for all of a Tailnet's network flow logs over a period of time.",
        ),
      ),
    ),
  getTailnetTailnetLoggingLogTypeStreamStatus: oc
    .route({
      method: 'GET',
      path: '/tailnet/{tailnet}/logging/{logType}/stream/status',
      tags: ['Logging'],
      summary: 'Get log streaming status',
      description:
        'Retrieve the log streaming status for the provided log type.\n\nOAuth Scope: `log_streaming:read`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        logType: LogTypeSchema,
      }),
    )
    .output(LogstreamEndpointPublishingStatusSchema),
  getTailnetTailnetLoggingLogTypeStream: oc
    .route({
      method: 'GET',
      path: '/tailnet/{tailnet}/logging/{logType}/stream',
      tags: ['Logging'],
      summary: 'Get log streaming configuration',
      description:
        'Retrieve the log streaming configuration for the provided log type.\n\nOAuth Scope: `log_streaming:read`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        logType: LogTypeSchema,
      }),
    )
    .output(LogstreamEndpointConfigurationSchema),
  putTailnetTailnetLoggingLogTypeStream: oc
    .route({
      method: 'PUT',
      path: '/tailnet/{tailnet}/logging/{logType}/stream',
      tags: ['Logging'],
      summary: 'Set log streaming configuration',
      description:
        'Set the log streaming configuration for the provided log type.\n\nOAuth Scope: `log_streaming`. `device_invites` and `policy_file` are also required if streaming to a [private endpoint](https://tailscale.com/docs/features/logging/log-streaming#private-endpoints).\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        logType: LogTypeSchema,
        destinationType: v.optional(
          v.pipe(
            v.picklist([
              'splunk',
              'elastic',
              'panther',
              'cribl',
              'crowdstrike',
              'datadog',
              'axiom',
              's3',
            ]),
            v.description('The type of system to which logs are being streamed.'),
            v.metadata({ examples: ['elastic'] }),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL to which log streams are being posted. If the DestinationType is `s3`, the URL may be (and often is) empty to use the official Amazon S3 endpoint.',
            ),
            v.metadata({ examples: ['http://100.71.134.73:80/config-log-datastream'] }),
          ),
        ),
        user: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The username with which log streams to this endpoint are authenticated.',
            ),
            v.metadata({ examples: ['myusername'] }),
          ),
        ),
        uploadPeriodMinutes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.maxValue(1440)),
            v.description(
              'An optional number of minutes to wait in between uploading new logs. If the quantity of logs does not fit within a single upload, multiple uploads will be made.',
            ),
            v.metadata({ examples: [5] }),
          ),
        ),
        compressionFormat: v.optional(
          v.pipe(
            v.picklist(['zstd', 'gzip', 'none']),
            v.description(
              'The compression algorithm with which to compress logs. `none` disables compression. Defaults to `none`.',
            ),
            v.metadata({ examples: ['zstd'] }),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The token/password with which log streams to this endpoint should be authenticated.',
            ),
            v.metadata({ examples: ['mytoken'], writeOnly: true }),
          ),
        ),
        s3Bucket: v.optional(
          v.pipe(
            v.string(),
            v.description('The S3 bucket name. Required if the destinationType is `s3`.'),
            v.metadata({ examples: ['mycompany-mybucket'] }),
          ),
        ),
        s3Region: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The region in which the S3 bucket is located. Required if the destinationType is `s3`.',
            ),
            v.metadata({ examples: ['us-east-1'] }),
          ),
        ),
        s3KeyPrefix: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional S3 key prefix to prepend to the auto-generated S3 key name.',
            ),
          ),
        ),
        s3AuthenticationType: v.optional(
          v.pipe(
            v.picklist(['accesskey', 'rolearn']),
            v.description(
              'What type of authentication to use for S3. Required if the destinationType is `s3`. Tailscale recommends using `rolearn`. See [Amazon documentation](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html).',
            ),
          ),
        ),
        s3AccessKeyId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The S3 access key ID. Required if the destinationType is `s3` and `authenticationType` is `accesskey`.',
            ),
          ),
        ),
        s3SecretAccessKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The S3 secret access key. Required if the destinationType is `s3` and `authenticationType` is `accesskey`.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        s3RoleArn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Role ARN that Tailscale should supply to AWS when authenticating using role-based authentication. Required if the destinationType is `s3` and `authenticationType` is `rolearn`.',
            ),
          ),
        ),
        s3ExternalId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The AWS external id that Tailscale supplies when authenticating using role-based authentication. Populated if the destinationType is `s3` and `authenticationType` is `rolearn`. This corresponds to the `externalId` field obtained from [tailnet/{tailnet}/aws-external-id](#tag/logging/POST/tailnet/{tailnet}/aws-external-id).',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        gcsBucket: v.optional(
          v.pipe(
            v.string(),
            v.description('The GCS bucket name. Required if the destinationType is `gcs`.'),
          ),
        ),
        gcsKeyPrefix: v.optional(
          v.pipe(
            v.string(),
            v.description('An optional GCS key prefix to append to the GCS bucket name.'),
          ),
        ),
        gcsScopes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The GCS scopes needed to be able to write to the GCS bucket.'),
          ),
        ),
        gcsCredentials: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The JSON workload identity credentials from GCS needed for accessing the GCS account.',
            ),
          ),
        ),
      }),
    ),
  deleteTailnetTailnetLoggingLogTypeStream: oc
    .route({
      method: 'DELETE',
      path: '/tailnet/{tailnet}/logging/{logType}/stream',
      tags: ['Logging'],
      summary: 'Disable log streaming',
      description:
        'Delete the log streaming configuration for the provided log type.\n\nOAuth Scope: `log_streaming`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        logType: LogTypeSchema,
      }),
    ),
  postTailnetTailnetAwsExternalId: oc
    .route({
      method: 'POST',
      path: '/tailnet/{tailnet}/aws-external-id',
      tags: ['Logging'],
      summary: 'Create or get AWS external id',
      description:
        'Get an AWS external id to use for streaming tailnet logs to S3 using role-based authentication,\ncreating a new one for this tailnet when necessary.\n\nOAuth Scope: `log_streaming`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        reusable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to true, this same AWS external id will be returned on future calls to this endpoint, if and only if those calls also mark `reusable` as true, and the ID has not yet been linked with an AWS account.',
            ),
          ),
        ),
      }),
    )
    .output(AwsExternalIdSchema),
  postTailnetTailnetAwsExternalIdIdValidateAwsTrustPolicy: oc
    .route({
      method: 'POST',
      path: '/tailnet/{tailnet}/aws-external-id/{id}/validate-aws-trust-policy',
      tags: ['Logging'],
      summary: 'Validate external ID integration with IAM role trust policy',
      description:
        'Validate that Tailscale can assume your IAM role with (and only with)\nthis external ID.\n\nOAuth Scope: `log_streaming`.\n',
      successDescription: 'Validation succeeded for this external ID and IAM role.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        id: v.string(),
        roleArn: v.optional(
          v.pipe(
            v.string(),
            v.description('ARN of the AWS IAM role to validate with this external ID.'),
          ),
        ),
      }),
    ),
  getTailnetTailnetDnsNameservers: oc
    .route({
      method: 'GET',
      path: '/tailnet/{tailnet}/dns/nameservers',
      tags: ['DNS'],
      summary: 'List DNS nameservers',
      description: 'Lists the global DNS nameservers for a tailnet.\n',
      successDescription: 'Successful operation.',
    })
    .input(v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(
      v.partial(
        v.object({
          dns: v.pipe(
            v.array(v.string()),
            v.description('DNS nameservers.\n'),
            v.metadata({ examples: [['8.8.8.8', '1.2.3.4']] }),
          ),
        }),
      ),
    ),
  postTailnetTailnetDnsNameservers: oc
    .route({
      method: 'POST',
      path: '/tailnet/{tailnet}/dns/nameservers',
      tags: ['DNS'],
      summary: 'Set DNS nameservers',
      description:
        'Replaces the list of global DNS nameservers for the given tailnet with the list supplied in the request.\n\nNote that changing the list of DNS nameservers may also affect the status of MagicDNS (if MagicDNS is on; learn about [MagicDNS](https://tailscale.com/docs/features/magicdns)).\nIf all nameservers have been removed, MagicDNS will be automatically disabled (until explicitly turned back on by the user).\n',
      successDescription: 'Succesful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        dns: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('DNS nameservers.\n'),
            v.metadata({ examples: [['8.8.8.8', '1.2.3.4']] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          dns: v.pipe(
            v.array(v.string()),
            v.description('DNS nameservers.\n'),
            v.metadata({ examples: [['8.8.8.8', '1.2.3.4']] }),
          ),
          magicDNS: v.pipe(
            v.boolean(),
            v.description('Whether MagicDNS is active for this tailnet.\n'),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
    ),
  getTailnetTailnetDnsPreferences: oc
    .route({
      method: 'GET',
      path: '/tailnet/{tailnet}/dns/preferences',
      tags: ['DNS'],
      summary: 'Get DNS preferences',
      description: 'Retrieves the DNS preferences that are currently set for the given tailnet.\n',
      successDescription: 'Succesful operation.',
    })
    .input(v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(DnsPreferencesSchema),
  postTailnetTailnetDnsPreferences: oc
    .route({
      method: 'POST',
      path: '/tailnet/{tailnet}/dns/preferences',
      tags: ['DNS'],
      summary: 'Set DNS preferences',
      description:
        'Set the DNS preferences for a tailnet; specifically, the MagicDNS setting.\nNote that MagicDNS is dependent on DNS servers.\nLearn about [MagicDNS](https://tailscale.com/docs/features/magicdns).\n\nIf there is at least one DNS server, then MagicDNS can be enabled.\nOtherwise, it returns an error.\n\nNote that removing all nameservers will turn off MagicDNS.\nTo reenable it, nameservers must be added back, and MagicDNS must be explicitly turned on.\n',
      successDescription: 'Succesful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        magicDNS: v.pipe(
          v.boolean(),
          v.description('Whether MagicDNS is active for this tailnet.\n'),
          v.metadata({ examples: [true] }),
        ),
      }),
    )
    .output(DnsPreferencesSchema),
  getTailnetTailnetDnsSearchpaths: oc
    .route({
      method: 'GET',
      path: '/tailnet/{tailnet}/dns/searchpaths',
      tags: ['DNS'],
      summary: 'List DNS search paths',
      description:
        'Retrieves the list of search paths, also referred to as *search domains*, that is currently set for the given tailnet.\n',
      successDescription: 'Successful operation.',
    })
    .input(v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(DnsSearchPathsSchema),
  postTailnetTailnetDnsSearchpaths: oc
    .route({
      method: 'POST',
      path: '/tailnet/{tailnet}/dns/searchpaths',
      tags: ['DNS'],
      summary: 'Set DNS search paths',
      description: 'Replaces the list of search paths for the given tailnet.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        searchPaths: v.pipe(
          v.array(v.string()),
          v.description('The search domains for the given tailnet.\n'),
          v.metadata({ examples: [['user1.example.com', 'user2.example.com']] }),
        ),
      }),
    )
    .output(DnsSearchPathsSchema),
  getTailnetTailnetDnsSplitDns: oc
    .route({
      method: 'GET',
      path: '/tailnet/{tailnet}/dns/split-dns',
      tags: ['DNS'],
      summary: 'Get split DNS',
      description:
        'Retrieves the split DNS settings, which is a map from domains to lists of nameservers, that is currently set for the given tailnet.\n',
      successDescription: 'Succesful operation.',
    })
    .input(v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(SplitDnsSchema),
  putTailnetTailnetDnsSplitDns: oc
    .route({
      method: 'PUT',
      path: '/tailnet/{tailnet}/dns/split-dns',
      tags: ['DNS'],
      summary: 'Set split DNS',
      description:
        'Replaces the split DNS settings for a given tailnet.\nSetting the value of a mapping to `null` clears the nameservers for that domain.\nSending an empty object clears nameservers for all domains.\n',
      successDescription: 'Succesful operation.',
    })
    .input(v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(SplitDnsSchema),
  patchTailnetTailnetDnsSplitDns: oc
    .route({
      method: 'PATCH',
      path: '/tailnet/{tailnet}/dns/split-dns',
      tags: ['DNS'],
      summary: 'Update split DNS',
      description:
        'Performs partial updates of the split DNS settings for a given tailnet.\nOnly domains specified in the request map will be modified.\nSetting the value of a mapping to `null` clears the nameservers for that domain.\n',
      successDescription: 'Succesful operation.',
    })
    .input(v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(SplitDnsSchema),
  getTailnetTailnetDnsConfiguration: oc
    .route({
      method: 'GET',
      path: '/tailnet/{tailnet}/dns/configuration',
      tags: ['DNS'],
      summary: 'Get DNS configuration',
      description:
        'Retrieves the full DNS configuration for a tailnet, including global nameservers, split DNS routes, search paths, and MagicDNS configuration.\n',
      successDescription: 'Successful operation.',
    })
    .input(v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(DnsConfigurationSchema),
  postTailnetTailnetDnsConfiguration: oc
    .route({
      method: 'POST',
      path: '/tailnet/{tailnet}/dns/configuration',
      tags: ['DNS'],
      summary: 'Set DNS configuration',
      description:
        'Replaces the DNS configuration for the given tailnet.\n\n- `nameservers` defines the global resolvers to use when `preferences.overrideLocalDNS` is true.\n- `splitDNS` maps DNS name suffixes (domains) to lists of resolvers for Split DNS.\n- `searchPaths` sets custom DNS search domain paths.\n- `preferences.overrideLocalDNS` controls whether resolvers in `nameservers` override the local OS configuration (true) or are used or local resolvers are used (false). Defaults to false.\n- `preferences.magicDNS` enables MagicDNS. Defaults to false.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        nameservers: v.optional(
          v.pipe(
            v.array(DnsConfigurationResolverSchema),
            v.description(
              'Global DNS resolvers to use. If `preferences.overrideLocalDNS` is true, these override the local OS configuration; otherwise they are used as fallback resolvers.\n',
            ),
            v.metadata({
              examples: [
                [
                  { address: '8.8.8.8', useWithExitNode: true },
                  { address: '1.1.1.1', useWithExitNode: false },
                ],
              ],
            }),
          ),
        ),
        splitDNS: v.optional(
          v.pipe(
            v.record(v.string(), v.nullable(v.array(DnsConfigurationResolverSchema))),
            v.description(
              'Map of DNS name suffixes (domains) to lists of resolvers for Split DNS and advanced routing overlays.\n',
            ),
            v.metadata({
              examples: [
                {
                  'corp.example.com': [
                    { address: '10.0.0.53', useWithExitNode: true },
                    { address: '10.0.1.53', useWithExitNode: true },
                  ],
                  'other.internal': [{ address: '10.0.2.53', useWithExitNode: false }],
                },
              ],
            }),
          ),
        ),
        searchPaths: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Search domain paths to apply.\n'),
            v.metadata({ examples: [['user1.example.com', 'user2.example.com']] }),
          ),
        ),
        preferences: v.optional(DnsConfigurationPreferencesSchema),
      }),
    )
    .output(DnsConfigurationSchema),
  getTailnetTailnetKeys: oc
    .route({
      method: 'GET',
      path: '/tailnet/{tailnet}/keys',
      tags: ['Keys'],
      summary: 'List tailnet keys',
      description:
        'Returns a list of active auth keys, API access tokens and trust credentials.\n\nIf the parameter {all} was not specified, the set of keys returned depends on the access token used to make the request:\n- If the API call is made with a user-owned API access token, this returns only the keys owned by that user.\n- If the API call is made with an access token derived from an OAuth client, this returns all OAuth clients for the tailnet.\n- If the API call is made with an access token derived from a federated identity, this returns all federated identities for the tailnet.\n\nOAuth Scope: `api_access_tokens:read` grants access to personal API access tokens.\n\nOAuth Scope: `auth_keys:read` grants access to machine auth keys.\n\nOAuth Scope: `oauth_keys:read` grants access to OAuth clients and OAuth tokens.\n\nOAuth Scope: `federated_keys:read` grants access to federated identities.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        all: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          keys: v.pipe(
            v.array(KeySchema),
            v.description('A list of the active keys.'),
            v.metadata({
              examples: [
                [
                  {
                    id: 'XXXX14CNTRL',
                    keyType: 'client',
                    created: '2021-12-09T23:22:39Z',
                    scopes: ['all'],
                    description: 'test key',
                    userId: 'uscwcTtzzo11DEVEL',
                  },
                  {
                    id: 'XXXXZ3CNTRL',
                    keyType: 'api',
                    expirySeconds: 7776000,
                    created: '2021-12-09T23:22:39Z',
                    expires: '2022-03-09T23:22:39Z',
                    scopes: ['all'],
                    description: 'production key',
                    userId: 'uscwcTtzzo11DEVEL',
                  },
                  {
                    id: 'XXXX43CNTRL',
                    keyType: 'auth',
                    expirySeconds: 7776000,
                    created: '2021-12-09T23:22:39Z',
                    expires: '2022-03-09T23:22:39Z',
                    capabilities: {
                      devices: {
                        create: {
                          reusable: true,
                          ephemeral: false,
                          preauthorized: true,
                          tags: ['tag:example'],
                        },
                      },
                    },
                    description: 'dev access',
                    userId: 'uscwcTtzzo11DEVEL',
                  },
                ],
              ],
            }),
          ),
        }),
      ),
    ),
  postTailnetTailnetKeys: oc
    .route({
      method: 'POST',
      path: '/tailnet/{tailnet}/keys',
      tags: ['Keys'],
      summary: 'Create an auth key or trust credential',
      description:
        'Creates a new [auth key](https://tailscale.com/docs/features/access-control/auth-keys), or [trust credential](https://tailscale.com/docs/reference/trust-credentials) in the specified tailnet.\nTrust credentials include [OAuth clients](https://tailscale.com/docs/features/oauth-clients) and [federated identities](https://tailscale.com/docs/features/workload-identity-federation).\nThe key will be associated with the user who owns the API access token used to make this call,\nor, if the call is made with an access token derived from an OAuth client or federated identity, the key will be owned by the tailnet.\n\nReturns a JSON object with the generated key.\nThe key should be recorded and kept safe and secure because it wields the capabilities or scopes specified in the request.\nThe identity of the key is embedded in the key itself and can be used to perform operations on the key (e.g., revoking it or retrieving information about it).\nThe full key can no longer be retrieved after the initial response.\n\nOAuth Scope: `auth_keys` grants access to create machine auth keys. If you include `nodeAttributes` in the request body, you must also have `devices:posture_attributes`.\n\nOAuth Scope: `oauth_keys` grants access to create OAuth clients.\n\nOAuth Scope: `federated_keys` grants access to created federated identities.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        keyType: v.optional(
          v.pipe(
            v.picklist(['auth', 'client', 'federated']),
            v.description('The type of key to create. Defaults to "auth" if omitted.\n'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A short string specifying the purpose of the key. Can be a maximum of 50 alphanumeric characters. Hyphens and spaces are also allowed.\n',
            ),
            v.metadata({ examples: ['dev access'] }),
          ),
        ),
        capabilities: v.optional(KeyCapabilitiesSchema),
        expirySeconds: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specifies the duration in seconds until the key expires. Defaults to 90 days if not supplied.\n\nOnly applies to auth keys.\n',
            ),
            v.metadata({ examples: [86400] }),
          ),
        ),
        scopes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of scopes to grant to the key. At least one scope is required for OAuth clients and federated identities.\nSee [trust credentials scopes](https://tailscale.com/docs/reference/trust-credentials#scopes) for a list of available scopes.\n\nOnly applies to OAuth clients and federated identities.\n',
            ),
            v.metadata({ examples: [['all:read']] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of tags associated to the trust credential. Auth keys created with this credential must have these exact tags, or tags owned by the credential\'s tags.\nMandatory if the scopes include "devices:core" or "auth_keys".\n\nOnly applies to OAuth clients and federated identities.\n',
            ),
            v.metadata({ examples: [['tag:example']] }),
          ),
        ),
        issuer: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'The issuer of the OIDC identity token used in the token exchange. Must be a valid and publicly reachable https:// URL.\n\nOnly applies to federated identities.\n',
            ),
            v.metadata({ examples: ['https://example.com'] }),
          ),
        ),
        subject: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The pattern used when matching against the `sub` claim from an OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
            ),
            v.metadata({ examples: ['my-example-subject-*'] }),
          ),
        ),
        audience: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The value used when matching against the `aud` claim from an OIDC identity token.\n\nSpecifying the audience is optional as Tailscale will generate a secure audience at creation time by default.\nIt is recommended to let Tailscale generate the audience unless the identity provider you are integrating with\nrequires a specific audience format.\n\nOnly applies to federated identities.\n',
            ),
            v.metadata({ examples: ['api.tailscale.com/Tz8TefihCR11DEVEL-kqc11MVpwu11DEVEL'] }),
          ),
        ),
        customClaimRules: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
            ),
            v.metadata({
              examples: [
                {
                  exampleAdditionalClaim: 'valueToMatch',
                  otherAdditionalClaim: 'valueWithWildcard*',
                },
              ],
            }),
          ),
        ),
      }),
    )
    .output(KeySchema),
  getTailnetTailnetKeysKeyId: oc
    .route({
      method: 'GET',
      path: '/tailnet/{tailnet}/keys/{keyId}',
      tags: ['Keys'],
      summary: 'Get key',
      description:
        'Returns a JSON object with information about a specific api access token, OAuth client, federated identity, or auth key, such as its creation and expiration dates and its capabilities.\n\nOAuth Scope: `api_access_tokens:read` grants access to personal API access tokens.\n\nOAuth Scope: `auth_keys:read` grants access to machine auth keys.\n\nOAuth Scope: `oauth_keys:read` grants access to OAuth clients and OAuth tokens.\n\nOAuth Scope: `federated_keys:read` grants access to federated identities.\n',
      successDescription:
        'Successful operation.\n\nResponse for a revoked (deleted) or expired key will have an `invalid` field set to true.\n',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        keyId: v.pipe(v.string(), v.metadata({ examples: ['k123456CNTRL'] })),
      }),
    )
    .output(KeySchema),
  putTailnetTailnetKeysKeyId: oc
    .route({
      method: 'PUT',
      path: '/tailnet/{tailnet}/keys/{keyId}',
      tags: ['Keys'],
      summary: 'Set key',
      description:
        'Set the configuration for an existing OAuth client or federated identity.\n\nOAuth Scope: `oauth_keys` grants access to OAuth clients.\n\nOAuth Scope: `federated_keys` grants access to federated identities.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        keyId: v.pipe(v.string(), v.metadata({ examples: ['k123456CNTRL'] })),
        keyType: v.optional(
          v.pipe(
            v.picklist(['client', 'federated']),
            v.description('The type of the key being updated.\n'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A short string specifying the purpose of the key. Can be a maximum of 50 alphanumeric characters. Hyphens and spaces are also allowed.\n',
            ),
            v.metadata({ examples: ['dev access'] }),
          ),
        ),
        scopes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of scopes to grant to the key. At least one scope is required.\nSee [trust credentials scopes](https://tailscale.com/docs/reference/trust-credentials#scopes) for a list of available scopes.\n',
            ),
            v.metadata({ examples: [['all:read']] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of tags associated to the trust credential. Auth keys created with this credential must have these exact tags, or tags owned by the credential\'s tags.\nMandatory if the scopes include "devices:core" or "auth_keys".\n',
            ),
            v.metadata({ examples: [['tag:example']] }),
          ),
        ),
        issuer: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'The issuer of the OIDC identity token used in the token exchange. Must be a valid https:// URL.\n\nOnly applies to federated identities.\n',
            ),
            v.metadata({ examples: ['https://example.com'] }),
          ),
        ),
        subject: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The pattern used when matching against the `sub` claim from an OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
            ),
            v.metadata({ examples: ['my-example-subject-*'] }),
          ),
        ),
        audience: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The value used when matching against the `aud` claim from an OIDC identity token.\n\nOnly applies to federated identities.\n',
            ),
            v.metadata({ examples: ['api.tailscale.com/Tz8TefihCR11DEVEL-kqc11MVpwu11DEVEL'] }),
          ),
        ),
        customClaimRules: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
            ),
            v.metadata({
              examples: [
                {
                  exampleAdditionalClaim: 'valueToMatch',
                  otherAdditionalClaim: 'valueWithWildcard*',
                },
              ],
            }),
          ),
        ),
      }),
    )
    .output(KeySchema),
  deleteTailnetTailnetKeysKeyId: oc
    .route({
      method: 'DELETE',
      path: '/tailnet/{tailnet}/keys/{keyId}',
      tags: ['Keys'],
      summary: 'Delete key',
      description:
        'Deletes a specific api access token or auth key.\n\nOAuth Scope: `api_access_tokens` grants access to personal API access tokens.\n\nOAuth Scope: `auth_keys` grants access to machine auth keys.\n\nOAuth Scope: `oauth_keys` grants access to OAuth clients and OAuth tokens.\n\nOAuth Scope: `federated_keys` grants access to federated identities.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        keyId: v.pipe(v.string(), v.metadata({ examples: ['k123456CNTRL'] })),
      }),
    ),
  getTailnetTailnetAcl: oc
    .route({
      method: 'GET',
      path: '/tailnet/{tailnet}/acl',
      tags: ['PolicyFile'],
      summary: 'Get policy file',
      description:
        'Retrieves the current policy file for the given tailnet; \nthis includes the ACL along with the rules and tests that have been defined.\n\nThis method can return the policy file as JSON or HuJSON, depending on the Accept header.\nThe response also includes an `ETag` header, which can be optionally included when [setting the policy file](#tag/policyfile/post/tailnet/{tailnet}/acl) to avoid missed updates.\n\nLearn more about [policy file ACL syntax](https://tailscale.com/docs/reference/syntax/policy-file).\n\nOAuth Scope: `policy_file:read`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        details: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.object({})),
  postTailnetTailnetAcl: oc
    .route({
      method: 'POST',
      path: '/tailnet/{tailnet}/acl',
      tags: ['PolicyFile'],
      summary: 'Set policy file',
      description:
        'Sets the ACL for the given tailnet. HuJSON and JSON are both accepted inputs.\nAn `If-Match` header can be set to avoid missed updates.\n\nOn success, returns the updated ACL in JSON or HuJSON according to the `Accept` header.\nOtherwise, errors are returned for incorrectly defined ACLs, ACLs with failing tests on attempted updates, and mismatched `If-Match` header and `ETag`.\n\nLearn more about [policy file ACL syntax](https://tailscale.com/docs/reference/syntax/policy-file).\n\nOAuth Scope: `policy_file`.\n',
      successDescription: 'Successful operation.',
    })
    .input(v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(v.object({})),
  postTailnetTailnetAclPreview: oc
    .route({
      method: 'POST',
      path: '/tailnet/{tailnet}/acl/preview',
      tags: ['PolicyFile'],
      summary: 'Preview rule matches',
      description:
        'When given a user or IP port to match against,\nreturns the tailnet policy rules that apply to that resource,\nwithout saving the policy file to the server.\n',
      successDescription: 'The list of rules that apply to the resource.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        type: v.pipe(v.picklist(['user', 'ipport']), v.metadata({ examples: ['user'] })),
        previewFor: v.pipe(v.string(), v.metadata({ examples: ['10.0.0.1:80'] })),
      }),
    )
    .output(
      v.object({
        matches: v.array(
          v.object({
            users: v.pipe(
              v.array(v.string()),
              v.description('Source entities affected by the rule.\n'),
              v.metadata({ examples: [['*']] }),
            ),
            ports: v.pipe(
              v.array(v.string()),
              v.description('Destinations that can be accessed.\n'),
              v.metadata({ examples: [['*.*']] }),
            ),
            lineNumber: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description("The rule's location in the policy file.\n"),
              v.metadata({ examples: [19] }),
            ),
          }),
        ),
        type: v.pipe(
          v.string(),
          v.description('Echoes the `type` provided in the request.\n'),
          v.metadata({ examples: ['user'] }),
        ),
        previewFor: v.pipe(
          v.string(),
          v.description('Echoes the `previewFor` provided in the request.\n'),
          v.metadata({ examples: ['user1@example.com'] }),
        ),
      }),
    ),
  postTailnetTailnetAclValidate: oc
    .route({
      method: 'POST',
      path: '/tailnet/{tailnet}/acl/validate',
      tags: ['PolicyFile'],
      summary: 'Validate and test policy file',
      description:
        "This endpoint works in one of two modes, neither of which modifies your current tailnet policy file:\n\n- Run ACL tests: When the request body contains ACL tests as a JSON array,\n  Tailscale runs ACL tests against the tailnet's current policy file.\n  Learn more about [ACL tests](https://tailscale.com/docs/reference/syntax/policy-file#tests).\n- Validate a new policy file: When the request body is a JSON object,\n  Tailscale interprets the body as a hypothetical new tailnet policy file with new ACLs,\n  including any new rules and tests.\n  It validates that the policy file is parsable and runs tests to validate the existing rules.\n\nIn either case, this method does not modify the tailnet policy file in any way.\n\nOAuth Scope: `policy_file:read`.\n",
      successDescription:
        'Validation or tests have run. An empty response body implies passing validation or tests.',
    })
    .input(v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(
      v.partial(
        v.object({
          message: v.pipe(v.string(), v.metadata({ examples: ['test(s) failed'] })),
          data: v.pipe(
            v.array(v.object({})),
            v.metadata({
              examples: [
                [
                  {
                    user: 'user1@example.com',
                    errors: ['address "2.2.2.2:22": want: Drop, got: Accept'],
                  },
                ],
              ],
            }),
          ),
        }),
      ),
    ),
  getTailnetTailnetPostureIntegrations: oc
    .route({
      method: 'GET',
      path: '/tailnet/{tailnet}/posture/integrations',
      tags: ['DevicePosture'],
      summary: 'List all posture integrations',
      description:
        'List all of the posture integrations for a tailnet.\n\nOAuth Scope: `feature_settings:read`.\n',
      successDescription: 'Successful operation.',
    })
    .input(v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(
      v.partial(
        v.object({
          integrations: v.pipe(
            v.array(PostureIntegrationSchema),
            v.description('List of PostureIntegrations.'),
          ),
        }),
      ),
    ),
  postTailnetTailnetPostureIntegrations: oc
    .route({
      method: 'POST',
      path: '/tailnet/{tailnet}/posture/integrations',
      tags: ['DevicePosture'],
      summary: 'Create a posture integration',
      description:
        'Create a posture integration, returning the resulting [PostureIntegration](#model/postureintegration).\n\nMust include `provider` and `clientSecret`.\n\nCurrently, only one integration for each provider is supported.\n\nOAuth Scope: `feature_settings`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        provider: v.optional(
          v.pipe(
            v.picklist(['falcon', 'intune', 'jamfpro', 'kandji', 'kolide', 'sentinelone']),
            v.description(
              'The device posture provider.\n\nRequired on POST requests, ignored on PATCH requests.\n',
            ),
            v.metadata({ examples: ['falcon'] }),
          ),
        ),
        cloudId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Identifies which of the provider's clouds to integrate with.\n\n- For CrowdStrike Falcon, it will be one of `us-1`, `us-2`, `eu-1` or `us-gov`.\n- For Microsoft Intune, it will be one of `global` or `us-gov`. \n- For Jamf Pro, Kandji and Sentinel One, it is the FQDN of your subdomain, for example `mydomain.sentinelone.net`.\n- For Kolide, this is left blank.\n",
            ),
            v.metadata({ examples: ['us-1'] }),
          ),
        ),
        clientId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Unique identifier for your client.\n\n- For Microsoft Intune, it will be your application's UUID.\n- For CrowdStrike Falcon and Jamf Pro, it will be your client id.\n- For Kandji, Kolide and Sentinel One, this is left blank.\n",
            ),
            v.metadata({ examples: ['us-1'] }),
          ),
        ),
        tenantId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Microsoft Intune directory (tenant) ID. For other providers, this is left blank.',
            ),
            v.metadata({ examples: ['d1ae389b-5207-43a2-afca-2de6b03ac7e3'] }),
          ),
        ),
        clientSecret: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The secret (auth key, token, etc.) used to authenticate with the provider.\n\nRequired when creating a new integration, may be omitted when updating an existing integration, in which case we retain the existing password.\n',
            ),
            v.metadata({ examples: ['as32598d#@%asdf'], writeOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('A unique identifier for the integration (generated by the system).'),
            v.metadata({ examples: ['pcBEPQVMpki7DEVEL'], readOnly: true }),
          ),
        ),
        configUpdated: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Timestamp of the last time this configuration was updated, in RFC 3339 format.',
            ),
            v.metadata({ examples: ['2024-06-18T13:43:43.239839Z'], readOnly: true }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.partial(
              v.object({
                lastSync: v.pipe(
                  v.string(),
                  v.description(
                    'Timestamp of the last synchronization with the device posture provider, in RFC 3339 format.',
                  ),
                  v.metadata({ examples: ['2024-06-18T08:44:33.872282-05:00'] }),
                ),
                error: v.pipe(
                  v.string(),
                  v.description(
                    'If the last synchronization failed, this shows the error message associated with the failed synchronization.',
                  ),
                  v.metadata({
                    examples: [
                      "Invalid Tenant ID.\nMicrosoft error: AADSTS90002: Tenant 'd1ae389b-5207-43a2-afca-2de6b03ac7e3' not found. Check to make sure you have the correct tenant ID and are signing into the correct cloud. Check with your subscription administrator, this may happen if there are no active subscriptions for the tenant. Trace ID: f6237360-98a2-4889-913b-e3d80aba7d00 Correlation ID: a2024a6e-7757-4406-8a8d-1b6ac2e03ad5 Timestamp: 2024-06-18 13:44:33Z",
                    ],
                  }),
                ),
                providerHostCount: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of devices known to the provider.'),
                  v.metadata({ examples: [98] }),
                ),
                matchedCount: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of Tailscale nodes that were matched with provider.'),
                  v.metadata({ examples: [11] }),
                ),
                possibleMatchedCount: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of Tailscale nodes with identifiers for matching.'),
                  v.metadata({ examples: [16] }),
                ),
              }),
            ),
            v.description('Most recent status for this integration.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(PostureIntegrationSchema),
  getPostureIntegrationsId: oc
    .route({
      method: 'GET',
      path: '/posture/integrations/{id}',
      tags: ['DevicePosture'],
      summary: 'Get a posture integration',
      description:
        'Gets the posture integration identified by `{id}`.\n\nOAuth Scope: `feature_settings:read`.\n',
      successDescription: 'Successful operation.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['p56wQiqrn7mfDEVEL'] })) }))
    .output(PostureIntegrationSchema),
  deletePostureIntegrationsId: oc
    .route({
      method: 'DELETE',
      path: '/posture/integrations/{id}',
      tags: ['DevicePosture'],
      summary: 'Delete a posture integration',
      description: 'Delete a specific posture integration.\n\nOAuth Scope: `feature_settings`.\n',
      successDescription: 'Successful operation.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['p56wQiqrn7mfDEVEL'] })) })),
  patchPostureIntegrationsId: oc
    .route({
      method: 'PATCH',
      path: '/posture/integrations/{id}',
      tags: ['DevicePosture'],
      summary: 'Update a posture integration',
      description:
        'Updates the posture integration identified by `{id}`. You may omit the `clientSecret` from your request to retain the previously configured `clientSecret`.\n\nOAuth Scope: `feature_settings`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['p56wQiqrn7mfDEVEL'] })),
        provider: v.optional(
          v.pipe(
            v.picklist(['falcon', 'intune', 'jamfpro', 'kandji', 'kolide', 'sentinelone']),
            v.description(
              'The device posture provider.\n\nRequired on POST requests, ignored on PATCH requests.\n',
            ),
            v.metadata({ examples: ['falcon'] }),
          ),
        ),
        cloudId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Identifies which of the provider's clouds to integrate with.\n\n- For CrowdStrike Falcon, it will be one of `us-1`, `us-2`, `eu-1` or `us-gov`.\n- For Microsoft Intune, it will be one of `global` or `us-gov`. \n- For Jamf Pro, Kandji and Sentinel One, it is the FQDN of your subdomain, for example `mydomain.sentinelone.net`.\n- For Kolide, this is left blank.\n",
            ),
            v.metadata({ examples: ['us-1'] }),
          ),
        ),
        clientId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Unique identifier for your client.\n\n- For Microsoft Intune, it will be your application's UUID.\n- For CrowdStrike Falcon and Jamf Pro, it will be your client id.\n- For Kandji, Kolide and Sentinel One, this is left blank.\n",
            ),
            v.metadata({ examples: ['us-1'] }),
          ),
        ),
        tenantId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Microsoft Intune directory (tenant) ID. For other providers, this is left blank.',
            ),
            v.metadata({ examples: ['d1ae389b-5207-43a2-afca-2de6b03ac7e3'] }),
          ),
        ),
        clientSecret: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The secret (auth key, token, etc.) used to authenticate with the provider.\n\nRequired when creating a new integration, may be omitted when updating an existing integration, in which case we retain the existing password.\n',
            ),
            v.metadata({ examples: ['as32598d#@%asdf'], writeOnly: true }),
          ),
        ),
        configUpdated: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Timestamp of the last time this configuration was updated, in RFC 3339 format.',
            ),
            v.metadata({ examples: ['2024-06-18T13:43:43.239839Z'], readOnly: true }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.partial(
              v.object({
                lastSync: v.pipe(
                  v.string(),
                  v.description(
                    'Timestamp of the last synchronization with the device posture provider, in RFC 3339 format.',
                  ),
                  v.metadata({ examples: ['2024-06-18T08:44:33.872282-05:00'] }),
                ),
                error: v.pipe(
                  v.string(),
                  v.description(
                    'If the last synchronization failed, this shows the error message associated with the failed synchronization.',
                  ),
                  v.metadata({
                    examples: [
                      "Invalid Tenant ID.\nMicrosoft error: AADSTS90002: Tenant 'd1ae389b-5207-43a2-afca-2de6b03ac7e3' not found. Check to make sure you have the correct tenant ID and are signing into the correct cloud. Check with your subscription administrator, this may happen if there are no active subscriptions for the tenant. Trace ID: f6237360-98a2-4889-913b-e3d80aba7d00 Correlation ID: a2024a6e-7757-4406-8a8d-1b6ac2e03ad5 Timestamp: 2024-06-18 13:44:33Z",
                    ],
                  }),
                ),
                providerHostCount: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of devices known to the provider.'),
                  v.metadata({ examples: [98] }),
                ),
                matchedCount: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of Tailscale nodes that were matched with provider.'),
                  v.metadata({ examples: [11] }),
                ),
                possibleMatchedCount: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of Tailscale nodes with identifiers for matching.'),
                  v.metadata({ examples: [16] }),
                ),
              }),
            ),
            v.description('Most recent status for this integration.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(PostureIntegrationSchema),
  getTailnetTailnetUsers: oc
    .route({
      method: 'GET',
      path: '/tailnet/{tailnet}/users',
      tags: ['Users'],
      summary: 'List users',
      description: 'List all users of a tailnet.\n\nOAuth Scope: `users:read`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        type: v.optional(
          v.pipe(
            v.optional(v.picklist(['member', 'shared', 'all']), 'member'),
            v.metadata({ examples: ['member'] }),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.optional(
              v.picklist([
                'owner',
                'member',
                'admin',
                'it-admin',
                'network-admin',
                'billing-admin',
                'auditor',
                'all',
              ]),
              'all',
            ),
            v.metadata({ examples: ['all'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ users: v.array(UserSchema) }))),
  getUsersUserId: oc
    .route({
      method: 'GET',
      path: '/users/{userId}',
      tags: ['Users'],
      summary: 'Get a user',
      description: 'Retrieve details about the specified user.\n\nOAuth Scope: `users:read`.\n',
      successDescription: 'Successful operation.',
    })
    .input(v.object({ userId: v.string() }))
    .output(UserSchema),
  postUsersUserIdRole: oc
    .route({
      method: 'POST',
      path: '/users/{userId}/role',
      tags: ['Users'],
      summary: 'Update user role',
      description:
        "Update the role for the specified user.\n\nLearn more about [user roles](/docs/reference/user-roles).\n\nOAuth Scope: `users`.\n\n> ⓘ User-based access tokens cannot update their own user's role.\n",
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        userId: v.string(),
        role: v.optional(
          v.pipe(
            v.picklist([
              'owner',
              'member',
              'admin',
              'it-admin',
              'network-admin',
              'billing-admin',
              'auditor',
            ]),
            v.description(
              'The role of the user. Learn more about [user roles](/docs/reference/user-roles).\nA pending user cannot be made the owner until they are approved.\n',
            ),
            v.metadata({ examples: ['member'] }),
          ),
        ),
      }),
    ),
  postUsersUserIdApprove: oc
    .route({
      method: 'POST',
      path: '/users/{userId}/approve',
      tags: ['Users'],
      summary: 'Approve a user',
      description:
        "Approve a pending user's access to the tailnet.\nThis is a no-op if user approval has not been enabled for the tailnet, or if the user is already approved.\n\nUser approval can be managed using the [tailnet settings endpoints](#tag/tailnetsettings).\n\nLearn more about [user approval](/docs/features/access-control/user-approval) and [enabling user approval for your network](/docs/features/access-control/user-approval#enable-user-approval-for-your-network).\n\nOAuth Scope: `users`.\n\n> ⓘ User-based access tokens cannot approve their own user.\n",
      successDescription: 'Successful operation.',
    })
    .input(v.object({ userId: v.string() })),
  postUsersUserIdSuspend: oc
    .route({
      method: 'POST',
      path: '/users/{userId}/suspend',
      tags: ['Users'],
      summary: 'Suspend a user',
      description:
        'Suspends a user from their tailnet. Learn more about [suspending users](/docs/features/sharing/how-to/remove-team-members#suspending-users).\n\nOAuth Scope: `users`.\n\n> ⓘ User-based access tokens cannot suspend their own user.\n',
      successDescription: 'Successful operation.',
    })
    .input(v.object({ userId: v.string() })),
  postUsersUserIdRestore: oc
    .route({
      method: 'POST',
      path: '/users/{userId}/restore',
      tags: ['Users'],
      summary: 'Restore a user',
      description:
        "Restores a suspended user's access to their tailnet. Learn more about [restoring users](/docs/features/sharing/how-to/remove-team-members#restoring-users).\n\nOAuth Scope: `users`.\n\n> ⓘ User-based access tokens cannot restore their own user.\n",
      successDescription: 'Successful operation.',
    })
    .input(v.object({ userId: v.string() })),
  postUsersUserIdDelete: oc
    .route({
      method: 'POST',
      path: '/users/{userId}/delete',
      tags: ['Users'],
      summary: 'Delete a user',
      description:
        'Delete a user from their tailnet. Learn more about [deleting users](/docs/features/sharing/how-to/remove-team-members#deleting-users).\n\nOAuth Scope: `users`.\n\n> ⓘ User-based access tokens cannot delete their own user.\n',
      successDescription: 'Successful operation.',
    })
    .input(v.object({ userId: v.string() })),
  getTailnetTailnetContacts: oc
    .route({
      method: 'GET',
      path: '/tailnet/{tailnet}/contacts',
      tags: ['Contacts'],
      summary: 'Get contacts',
      description:
        "Retrieve the tailnet's current contacts.\n\nOAuth Scope: `account_settings:read`.\n",
      successDescription: 'Successful operation.',
    })
    .input(v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(
      v.partial(
        v.object({ account: ContactSchema, support: ContactSchema, security: ContactSchema }),
      ),
    ),
  patchTailnetTailnetContactsContactType: oc
    .route({
      method: 'PATCH',
      path: '/tailnet/{tailnet}/contacts/{contactType}',
      tags: ['Contacts'],
      summary: 'Update contact',
      description:
        'Update the preferences for this type of contact. If the email address has changed, the system will send a verification email to confirm the change.\n\nOAuth Scope: `account_settings`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        contactType: v.pipe(
          v.picklist(['account', 'support', 'security']),
          v.metadata({ examples: ['account'] }),
        ),
        email: v.pipe(
          v.string(),
          v.description("The contact's email address."),
          v.metadata({ examples: ['newuser@example.com'] }),
        ),
      }),
    ),
  postTailnetTailnetContactsContactTypeResendVerificationEmail: oc
    .route({
      method: 'POST',
      path: '/tailnet/{tailnet}/contacts/{contactType}/resend-verification-email',
      tags: ['Contacts'],
      summary: 'Resend verification email',
      description:
        'Resends the verification email for this contact, if and only if verification is still pending.\n\nOAuth Scope: `account_settings`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        contactType: v.pipe(
          v.picklist(['account', 'support', 'security']),
          v.metadata({ examples: ['account'] }),
        ),
      }),
    ),
  getTailnetTailnetWebhooks: oc
    .route({
      method: 'GET',
      path: '/tailnet/{tailnet}/webhooks',
      tags: ['Webhooks'],
      summary: 'List webhooks',
      description: 'List all webhooks for a tailnet.\n\nOAuth Scope: `webhooks:read`.\n',
      successDescription: 'Successful operation.',
    })
    .input(v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(v.partial(v.object({ webhooks: v.array(WebhookSchema) }))),
  postTailnetTailnetWebhooks: oc
    .route({
      method: 'POST',
      path: '/tailnet/{tailnet}/webhooks',
      tags: ['Webhooks'],
      summary: 'Create a webhook',
      description: 'Create a webhook within a tailnet.\n\nOAuth Scope: `webhooks`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        endpointUrl: v.pipe(
          v.string(),
          v.description('The endpoint that events are sent to from Tailscale via POST requests.\n'),
          v.metadata({ examples: ['https://example.com/endpoint'] }),
        ),
        providerType: v.optional(ProviderTypeSchema),
        subscriptions: SubscriptionsSchema,
      }),
    )
    .output(WebhookSchema),
  getWebhooksEndpointId: oc
    .route({
      method: 'GET',
      path: '/webhooks/{endpointId}',
      tags: ['Webhooks'],
      summary: 'Get webhook',
      description: 'Retrieve a specific webhook.\n\nOAuth Scope: `webhooks:read`.\n',
      successDescription: 'Successful operation.',
    })
    .input(v.object({ endpointId: v.string() }))
    .output(WebhookSchema),
  deleteWebhooksEndpointId: oc
    .route({
      method: 'DELETE',
      path: '/webhooks/{endpointId}',
      tags: ['Webhooks'],
      summary: 'Delete webhook',
      description: 'Delete a specific webhook.\n\nOAuth Scope: `webhooks`.\n',
      successDescription: 'Successful operation.',
    })
    .input(v.object({ endpointId: v.string() })),
  patchWebhooksEndpointId: oc
    .route({
      method: 'PATCH',
      path: '/webhooks/{endpointId}',
      tags: ['Webhooks'],
      summary: 'Update webhook',
      description: 'Update a specific webhook.\n\nOAuth Scope: `webhooks`.\n',
      successDescription: 'Successful operation.',
    })
    .input(v.object({ endpointId: v.string(), subscriptions: v.optional(SubscriptionsSchema) }))
    .output(WebhookSchema),
  postWebhooksEndpointIdTest: oc
    .route({
      method: 'POST',
      path: '/webhooks/{endpointId}/test',
      tags: ['Webhooks'],
      summary: 'Test a webhook',
      description:
        'Test a specific webhook by sending out a test event to the endpoint URL.\nThis endpoint queues the event which is sent out asynchronously.\n\nIf your webhook is configured correctly, within a few seconds your webhook endpoint should receive an event with type of "test".\n\nOAuth Scope: `webhooks`.\n',
      successStatus: 202,
      successDescription: 'Successfully queued test event.',
    })
    .input(v.object({ endpointId: v.string() })),
  postWebhooksEndpointIdRotate: oc
    .route({
      method: 'POST',
      path: '/webhooks/{endpointId}/rotate',
      tags: ['Webhooks'],
      summary: 'Rotate webhook secret',
      description:
        'Rotate and generate a new secret for a specific webhook.\n\nThis secret is used for generating the `Tailscale-Webhook-Signature` header in requests sent to the endpoint URL.\nLearn more about [verifying webhook event signatures](/docs/features/webhooks#verifying-an-event-signature).\n\nOAuth Scope: `webhooks`.\n',
      successDescription: 'Successful operation.',
    })
    .input(v.object({ endpointId: v.string() }))
    .output(WebhookSchema),
  getTailnetTailnetSettings: oc
    .route({
      method: 'GET',
      path: '/tailnet/{tailnet}/settings',
      tags: ['TailnetSettings'],
      summary: 'Get tailnet settings',
      description:
        'Retrieve the settings for a specific tailnet.\n\nOAuth Scope: `feature_settings:read` - required to view all settings except those governed by the below scopes.\n\nOAuth Scope: `logs:network:read` - required to view the `networkFlowLoggingOn` setting.\n\nOAuth Scope: `networking_settings:read` - required to view the `httpsEnabled` setting.\n\nOAuth Scope: `policy_file:read` - required to view the `aclsExternallyManagedOn` & `aclsExternalLink` settings.\n',
      successDescription: 'Successful operation.',
    })
    .input(v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(TailnetSettingsSchema),
  patchTailnetTailnetSettings: oc
    .route({
      method: 'PATCH',
      path: '/tailnet/{tailnet}/settings',
      tags: ['TailnetSettings'],
      summary: 'Update tailnet settings',
      description:
        'Update the settings for a specific tailnet.\n\nOAuth Scope: `feature_settings` - required to update all settings except those governed by the below scopes.\n\nOAuth Scope: `logs:network` - required to update the `networkFlowLoggingOn` setting.\n\nOAuth Scope: `networking_settings` - required to update the `httpsEnabled` setting.\n\nOAuth Scope: `policy_file` - required to update the `aclsExternallyManagedOn` & `aclsExternalLink` settings.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        aclsExternallyManagedOn: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Prevents users from editing policies in the admin console to avoid conflicts with external management workflows like GitOps or Terraform.\n',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        aclsExternalLink: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'Link to the external tailnet policy definition or management solution for this tailnet.\n',
            ),
            v.metadata({ examples: ['https://github.com/example/tailnet-policy'] }),
          ),
        ),
        adminConsoleSessionTimeoutMinutes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(43200)),
            v.description(
              'The [admin console session timeout](/docs/account/admin-console-session-timeout) for members of this tailnet.\nSetting it to 0 disables the timeout.\n',
            ),
            v.metadata({ examples: [180] }),
          ),
        ),
        devicesApprovalOn: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether [device approval](/docs/features/access-control/device-management/device-approval) is enabled for the tailnet.\n',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        devicesAutoUpdatesOn: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether [auto updates](/docs/features/client/update#auto-updates) are enabled for devices that belong to this tailnet.\n',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        devicesKeyDurationDays: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(180)),
            v.description(
              'The [key expiry](/docs/features/access-control/key-expiry) duration for devices on this tailnet.\n',
            ),
            v.metadata({ examples: [180] }),
          ),
        ),
        usersApprovalOn: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether [user approval](/docs/features/access-control/user-approval) is enabled for this tailnet.\n',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        usersRoleAllowedToJoinExternalTailnets: v.optional(
          v.pipe(
            v.picklist(['none', 'admin', 'member']),
            v.description(
              'Which user roles are allowed to [join external tailnets](/docs/features/sharing/how-to/invite-any-user).\n',
            ),
            v.metadata({ examples: ['admin'] }),
          ),
        ),
        networkFlowLoggingOn: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether [network flog logs](/docs/features/logging/network-flow-logs) are enabled for the tailnet.\n',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        regionalRoutingOn: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether [regional routing](/docs/features/route-selection#regional-routing) is enabled for the tailnet.\nA PATCH request should prefer setting `routeSelection`.\nA PATCH request must not specify both the `regionalRoutingOn` and `routeSelection` fields.\n',
            ),
            v.metadata({ examples: [false], readOnly: true }),
          ),
        ),
        routeSelection: v.optional(
          v.pipe(
            v.picklist([
              'active-passive-failover',
              'regional-routing',
              'regional-routing-failover',
              'magicroute',
            ]),
            v.description(
              'The [route selection](/docs/features/route-selection) algorithm used by the tailnet:\n* `active-passive-failover` - Active-passive failover (formerly known as "Failover")\n* `regional-routing` - Regional routing\n* `regional-routing-failover` - Regional routing with in-region failover\n* `magicroute` - MagicRoute\n\nA PATCH request must not specify both the `regionalRoutingOn` and `routeSelection` fields.\n',
            ),
            v.metadata({ examples: ['active-passive-failover'] }),
          ),
        ),
        postureIdentityCollectionOn: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether [identity collection](/docs/features/access-control/device-management/how-to/manage-identity) is enabled for [device posture](/docs/features/device-posture) integrations for the tailnet.\n',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        httpsEnabled: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether provisioning of [HTTPS certificates](/docs/how-to/set-up-https-certificates) is enabled for this tailnet.\n',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    )
    .output(TailnetSettingsSchema),
  getTailnetTailnetServices: oc
    .route({
      method: 'GET',
      path: '/tailnet/{tailnet}/services',
      tags: ['Services'],
      summary: 'List all Services',
      description:
        'List all Services configured for the tailnet. This includes all Services in the "advertised"\ntab of the Services page in the Tailscale admin console.\n\nOAuth Scope: `services:read`.\n',
      successDescription: 'Successful operation.',
    })
    .input(v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(v.partial(v.object({ vipServices: v.array(VIPServiceInfoSchema) }))),
  getTailnetTailnetServicesServiceName: oc
    .route({
      method: 'GET',
      path: '/tailnet/{tailnet}/services/{serviceName}',
      tags: ['Services'],
      summary: 'Get a Service',
      description:
        'Retrieve the details for the specified Service.\n\nOAuth Scope: `services:read`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        serviceName: v.string(),
      }),
    )
    .output(VIPServiceInfoSchema),
  putTailnetTailnetServicesServiceName: oc
    .route({
      method: 'PUT',
      path: '/tailnet/{tailnet}/services/{serviceName}',
      tags: ['Services'],
      summary: 'Update a Service',
      description:
        'Update or create the specified Service. If the Service does not exist, it will\ncreate a Service with the provided details. When creating a new Service, the name\nin the request body must match the serviceName path parameter. When updating an existing\nService, the path parameter is the current name of the Service, and the name in the request\nbody can be used to rename the Service.\n\nOAuth Scope: `services`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        serviceName: v.string(),
      }),
    )
    .output(VIPServiceInfoSchema),
  deleteTailnetTailnetServicesServiceName: oc
    .route({
      method: 'DELETE',
      path: '/tailnet/{tailnet}/services/{serviceName}',
      tags: ['Services'],
      summary: 'Delete a Service',
      description: 'Delete the specified Service from the tailnet.\n\nOAuth Scope: `services`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        serviceName: v.string(),
      }),
    ),
  getTailnetTailnetServicesServiceNameDevices: oc
    .route({
      method: 'GET',
      path: '/tailnet/{tailnet}/services/{serviceName}/devices',
      tags: ['Services'],
      summary: 'List devices hosting a Service',
      description:
        'List all devices that are hosting the specified Service.\n\nOAuth Scope: `services`, `devices:core`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        serviceName: v.string(),
      }),
    )
    .output(v.partial(v.object({ hosts: v.array(ServiceHostInfoSchema) }))),
  getTailnetTailnetServicesServiceNameDeviceDeviceIdApproved: oc
    .route({
      method: 'GET',
      path: '/tailnet/{tailnet}/services/{serviceName}/device/{deviceId}/approved',
      tags: ['Services'],
      summary: 'Get approval status of Service on a device',
      description:
        'Retrieve the approval status of the specified Service on a specific device.\n\nOAuth Scope: `services`, `devices:core`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        serviceName: v.string(),
        deviceId: v.string(),
      }),
    )
    .output(VIPServiceApprovalSchema),
  postTailnetTailnetServicesServiceNameDeviceDeviceIdApproved: oc
    .route({
      method: 'POST',
      path: '/tailnet/{tailnet}/services/{serviceName}/device/{deviceId}/approved',
      tags: ['Services'],
      summary: 'Update approval status of Service on a device',
      description:
        'Update the approval status of the specified Service on a specific device.\n\nOAuth Scope: `services`, `devices:core`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        serviceName: v.string(),
        deviceId: v.string(),
        approved: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether to approve or revoke approval for the Service on the device.\n',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(VIPServiceApprovalSchema),
  getTailnetTailnetOauthApps: oc
    .route({
      method: 'GET',
      path: '/tailnet/{tailnet}/oauth-apps',
      tags: ['OAuthApps'],
      summary: 'List OAuth apps',
      description: 'List all OAuth apps for a tailnet.\n\nOAuth Scope: `oauth_apps:read`.\n',
      successDescription: 'Successful operation.',
    })
    .input(v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(v.partial(v.object({ oauthApps: v.array(OAuthAppSchema) }))),
  postTailnetTailnetOauthApps: oc
    .route({
      method: 'POST',
      path: '/tailnet/{tailnet}/oauth-apps',
      tags: ['OAuthApps'],
      summary: 'Create an OAuth app',
      description:
        'Create an OAuth app within a tailnet.\n\nThe generated client secret is returned only in this response and cannot be retrieved later, so be sure to record it.\n\nOAuth Scope: `oauth_apps`.  If you include `allowedNodeAttributes` in the request body, you must also have `devices:posture_attributes`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        name: NameSchema,
        description: v.optional(DescriptionSchema),
        redirectURIs: RedirectURIsSchema,
        scopes: ScopesSchema,
        allowedNodeAttributes: v.optional(AllowedNodeAttributesSchema),
      }),
    )
    .output(OAuthAppSchema),
  getTailnetTailnetOauthAppsAppId: oc
    .route({
      method: 'GET',
      path: '/tailnet/{tailnet}/oauth-apps/{appId}',
      tags: ['OAuthApps'],
      summary: 'Get OAuth app',
      description: 'Retrieve a specific OAuth app.\n\nOAuth Scope: `oauth_apps:read`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        appId: v.pipe(v.string(), v.metadata({ examples: ['a123456CNTRL'] })),
      }),
    )
    .output(OAuthAppSchema),
  putTailnetTailnetOauthAppsAppId: oc
    .route({
      method: 'PUT',
      path: '/tailnet/{tailnet}/oauth-apps/{appId}',
      tags: ['OAuthApps'],
      summary: 'Update OAuth app',
      description:
        'Update a specific OAuth app.\n\nThe client secret is not regenerated and is not returned in this response.\n\nOAuth Scope: `oauth_apps`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        appId: v.pipe(v.string(), v.metadata({ examples: ['a123456CNTRL'] })),
        name: NameSchema,
        description: v.optional(DescriptionSchema),
        redirectURIs: RedirectURIsSchema,
        scopes: ScopesSchema,
        allowedNodeAttributes: v.optional(AllowedNodeAttributesSchema),
      }),
    )
    .output(OAuthAppSchema),
  deleteTailnetTailnetOauthAppsAppId: oc
    .route({
      method: 'DELETE',
      path: '/tailnet/{tailnet}/oauth-apps/{appId}',
      tags: ['OAuthApps'],
      summary: 'Delete OAuth app',
      description: 'Delete a specific OAuth app.\n\nOAuth Scope: `oauth_apps`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        appId: v.pipe(v.string(), v.metadata({ examples: ['a123456CNTRL'] })),
      }),
    ),
  getOrganizationsOrganizationTailnets: oc
    .route({
      method: 'GET',
      path: '/organizations/{organization}/tailnets',
      tags: ['Organizations'],
      summary: 'List tailnets',
      description:
        'List all tailnets in the organization, including the original tailnet and any\n[API-only tailnets](https://tailscale.com/docs/features/tailnet-creation-api) created with the tailnet creation\nAPI.\n\nOAuth Scope: `tailnets:read`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        organization: v.pipe(v.string(), v.metadata({ examples: ['-'] })),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    )
    .output(ListOrganizationTailnetsResponseSchema),
  postOrganizationsOrganizationTailnets: oc
    .route({
      method: 'POST',
      path: '/organizations/{organization}/tailnets',
      tags: ['Organizations'],
      summary: 'Create a tailnet',
      description:
        'Create an [API-only tailnet](https://tailscale.com/docs/features/tailnet-creation-api) in the organization.\nAPI-only tailnets have no human users and do not appear in the admin console. Use them for applications and\ninfrastructure that manage tailnets entirely through the API.\n\nAll plans can create a maximum of 10 tailnets, including their original tailnet. If your use case requires\nmore than 10 tailnets, [contact sales](https://tailscale.com/contact/sales).\n\nThe response includes an OAuth client for the new tailnet. The client secret is returned only in this response\nand cannot be retrieved later, so be sure to record it.\n\nOAuth Scope: `tailnets`.\n',
      successDescription: 'Successful operation.',
    })
    .input(
      v.object({
        organization: v.pipe(v.string(), v.metadata({ examples: ['-'] })),
        displayName: v.pipe(
          v.string(),
          v.description(
            'A custom name for the tailnet. It can contain letters, numbers, spaces, apostrophes, and hyphens, and must\nbe unique within the organization.\n',
          ),
          v.metadata({ examples: ['Production staging'] }),
        ),
      }),
    )
    .output(CreateOrganizationTailnetResponseSchema),
}
