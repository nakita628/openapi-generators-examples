import { oc } from '@orpc/contract'
import * as z from 'zod'
import { AddShareSchema } from './components'

export const contract = {
  postIndexPhpOcmShares: oc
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
      z.object({
        shareWith: z.string().meta({ description: 'The user who the share will be shared with' }),
        name: z.string().meta({ description: 'The resource name (e.g. document.odt)' }),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Share description' })
          .exactOptional(),
        providerId: z.string().meta({ description: 'Resource UID on the provider side' }),
        owner: z
          .string()
          .meta({ description: 'Provider specific UID of the user who owns the resource' }),
        ownerDisplayName: z
          .string()
          .nullable()
          .meta({ description: 'Display name of the user who shared the item' })
          .exactOptional(),
        sharedBy: z
          .string()
          .nullable()
          .meta({ description: 'Provider specific UID of the user who shared the resource' })
          .exactOptional(),
        sharedByDisplayName: z
          .string()
          .nullable()
          .meta({ description: 'Display name of the user who shared the resource' })
          .exactOptional(),
        protocol: z
          .object({
            name: z.string(),
            options: z.record(z.string(), z.object({})).exactOptional(),
            webdav: z.record(z.string(), z.object({})).exactOptional(),
          })
          .meta({
            description:
              "Legacy format: ['name' => 'webdav', 'options' => ['sharedSecret' => '...', 'permissions' => '...']], new single-protocol format: ['name' => 'webdav', 'webdav' => ['uri' => '...', 'sharedSecret' => '...', 'permissions' => [...]]], or multi-protocol envelope per OCM spec: ['name' => 'multi', 'webdav' => ['sharedSecret' => '...', ...], 'webapp' => [...]]",
          }),
        shareType: z.string().meta({ description: "'group' or 'user' share" }),
        resourceType: z.string().meta({ description: "'file', 'calendar',..." }),
      }),
    )
    .output(AddShareSchema),
  postIndexPhpOcmNotifications: oc
    .route({
      method: 'POST',
      path: '/index.php/ocm/notifications',
      tags: ['request_handler'],
      summary: 'Send a notification about a known share or resource',
      successStatus: 201,
      successDescription: 'The notification was successfully received',
    })
    .input(
      z.object({
        notificationType: z
          .string()
          .meta({ description: 'Notification type, e.g. SHARE_ACCEPTED' }),
        resourceType: z
          .string()
          .nullable()
          .meta({ description: 'calendar, file, contact,...' })
          .exactOptional(),
        providerId: z.string().nullable().meta({ description: 'ID of the share' }).exactOptional(),
        notification: z
          .record(z.string(), z.object({}))
          .nullable()
          .meta({ description: 'The actual payload of the notification' })
          .exactOptional(),
        senderDomain: z
          .string()
          .nullable()
          .meta({ description: 'Domain of the sending server' })
          .exactOptional(),
        shareType: z
          .string()
          .nullable()
          .meta({ description: 'Type of the recipient the notification is about, e.g. user' })
          .exactOptional(),
      }),
    )
    .output(z.record(z.string(), z.object({}))),
}
