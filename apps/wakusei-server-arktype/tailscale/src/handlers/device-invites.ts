import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeviceInviteSchema } from '../components'

export const getDeviceInvitesDeviceInviteId = os
  .route({
    method: 'GET',
    path: '/device-invites/{deviceInviteId}',
    tags: ['DeviceInvites'],
    summary: 'Get a device invite',
    description: 'Retrieve a specific device invite.\n\nOAuth Scope: `device_invites:read`.\n',
    successDescription: 'Successful operation.',
  })
  .input(type({ deviceInviteId: type('string') }))
  .output(DeviceInviteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceInvitesDeviceInviteId = os
  .route({
    method: 'DELETE',
    path: '/device-invites/{deviceInviteId}',
    tags: ['DeviceInvites'],
    summary: 'Delete a device invite',
    description: 'Delete a specific device invite.\n\nOAuth Scope: `device_invites`.\n',
    successDescription: 'Successful operation.',
  })
  .input(type({ deviceInviteId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceInvitesDeviceInviteIdResend = os
  .route({
    method: 'POST',
    path: '/device-invites/{deviceInviteId}/resend',
    tags: ['DeviceInvites'],
    summary: 'Resend a device invite',
    description:
      'Resend a device invite by email. You can only use this if the specified invite\nwas originally created with an email specified.\nRefer to [creating device invites for a device](#tag/deviceinvites/post/device/{deviceId}/device-invites).\n\nNote: Invite resends are rate limited to one per minute.\n\nNote that device invites cannot be resent using an API access token generated from an OAuth client as the shared device is scoped to a user.\n',
    successDescription: 'Successful operation.',
  })
  .input(type({ deviceInviteId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceInvitesAccept = os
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
    type({
      invite: type('string').describe(
        'The URL of the invite (in the form `https://login.tailscale.com/admin/invite/{code}`) or the `{code}` component of the URL.\n',
      ),
    }),
  )
  .output(
    type({
      'device?': type({
        'id?': type('string').describe('The `nodeId` for the device.\n'),
        'os?': type('string').describe('The operating system that the device is running.\n'),
        'name?': type('string').describe('The name of the device.\n'),
        'fqdn?': type('string').describe(
          'The MagicDNS name of the device.\nLearn more about MagicDNS at https://tailscale.com/docs/features/magicdns.\n',
        ),
        'ipv4?': type('string').describe('The IPv4 address of the device.\n'),
        'ipv6?': type('string').describe('The IPv6 address of the device.\n'),
        'includeExitNode?': type('boolean').describe(
          'Specifies whether the invited user is able to use the\ndevice as an exit node when the device is advertising as one.\n',
        ),
      }).describe('Information about the device being shared.\n'),
      'sharer?': type({
        'id?': type('string').describe('The ID of the user who created the share invite.\n'),
        'displayName?': type('string').describe(
          'The display name of the user who created the share invite.\n',
        ),
        'loginName?': type('string').describe(
          'The email address of the user who created the share invite.\n',
        ),
        'profilePicURL?': type('string').describe(
          'The profile pic URL for the user who created the share invite.\n',
        ),
      }).describe('The user who create the device share invite.\n'),
      'acceptedBy?': type({
        'id?': type('string').describe('The ID of the user who accepted the share invite.\n'),
        'displayName?': type('string').describe(
          'The display name of the user who accepted the share invite.\n',
        ),
        'loginName?': type('string').describe(
          'The email address of the user who accepted the share invite.\n',
        ),
        'profilePicURL?': type('string').describe(
          'The profile pic URL for the user who accepted the share invite.\n',
        ),
      }).describe('The user accepting the device share invite.\n'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
