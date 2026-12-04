import { os } from '@orpc/server'
import { type } from 'arktype'
import { AddShareSchema } from '../components'

export const postIndexPhpOcmShares = os
  .route({
    method: 'POST',
    path: '/index.php/ocm/shares',
    tags: ['request_handler'],
    summary: 'Add share',
    successStatus: 201,
    successDescription:
      'The notification was successfully received. The display name of the recipient might be returned in the body',
  })
  .input(
    type({
      shareWith: type('string').describe('The user who the share will be shared with'),
      name: type('string').describe('The resource name (e.g. document.odt)'),
      'description?': type('string | null').describe('Share description'),
      providerId: type('string').describe('Resource UID on the provider side'),
      owner: type('string').describe('Provider specific UID of the user who owns the resource'),
      'ownerDisplayName?': type('string | null').describe(
        'Display name of the user who shared the item',
      ),
      'sharedBy?': type('string | null').describe(
        'Provider specific UID of the user who shared the resource',
      ),
      'sharedByDisplayName?': type('string | null').describe(
        'Display name of the user who shared the resource',
      ),
      protocol: type({
        name: 'string',
        'options?': type({ '[string]': type({}) }),
        'webdav?': type({ '[string]': type({}) }),
      }).describe(
        "Legacy format: ['name' => 'webdav', 'options' => ['sharedSecret' => '...', 'permissions' => '...']], new single-protocol format: ['name' => 'webdav', 'webdav' => ['uri' => '...', 'sharedSecret' => '...', 'permissions' => [...]]], or multi-protocol envelope per OCM spec: ['name' => 'multi', 'webdav' => ['sharedSecret' => '...', ...], 'webapp' => [...]]",
      ),
      shareType: type('string').describe("'group' or 'user' share"),
      resourceType: type('string').describe("'file', 'calendar',..."),
    }),
  )
  .output(AddShareSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexPhpOcmNotifications = os
  .route({
    method: 'POST',
    path: '/index.php/ocm/notifications',
    tags: ['request_handler'],
    summary: 'Send a notification about a known share or resource',
    successStatus: 201,
    successDescription: 'The notification was successfully received',
  })
  .input(
    type({
      notificationType: type('string').describe('Notification type, e.g. SHARE_ACCEPTED'),
      'resourceType?': type('string | null').describe('calendar, file, contact,...'),
      'providerId?': type('string | null').describe('ID of the share'),
      'notification?': type(type({ '[string]': type({}) }))
        .or('null')
        .describe('The actual payload of the notification'),
      'senderDomain?': type('string | null').describe('Domain of the sending server'),
      'shareType?': type('string | null').describe(
        'Type of the recipient the notification is about, e.g. user',
      ),
    }),
  )
  .output(type({ '[string]': type({}) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
