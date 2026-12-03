import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AttachmentSchema,
  ContactSchema,
  LocationSchema,
  MenuItemSchema,
  NotificationConfigSchema,
} from '../components'

export const getTimeline = os
  .route({
    method: 'GET',
    path: '/timeline',
    tags: ['timeline'],
    description: 'Retrieves a list of timeline items for the authenticated user.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      alt: z.literal('json').default('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().default(true).exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      bundleId: z.string().exactOptional(),
      includeDeleted: z.stringbool().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      orderBy: z.enum(['displayTime', 'writeTime']).exactOptional(),
      pageToken: z.string().exactOptional(),
      pinnedOnly: z.stringbool().exactOptional(),
      sourceItemId: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTimeline = os
  .route({
    method: 'POST',
    path: '/timeline',
    tags: ['timeline'],
    description: 'Inserts a new item into the timeline.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      alt: z.literal('json').default('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().default(true).exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTimelineId = os
  .route({
    method: 'GET',
    path: '/timeline/{id}',
    tags: ['timeline'],
    description: 'Gets a single timeline item by ID.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      id: z.string(),
      alt: z.literal('json').default('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().default(true).exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTimelineId = os
  .route({
    method: 'PUT',
    path: '/timeline/{id}',
    tags: ['timeline'],
    description: 'Updates a timeline item in place.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      id: z.string(),
      alt: z.literal('json').default('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().default(true).exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTimelineId = os
  .route({
    method: 'DELETE',
    path: '/timeline/{id}',
    tags: ['timeline'],
    description: 'Deletes a timeline item.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      id: z.string(),
      alt: z.literal('json').default('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().default(true).exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTimelineId = os
  .route({
    method: 'PATCH',
    path: '/timeline/{id}',
    tags: ['timeline'],
    description: 'Updates a timeline item in place. This method supports patch semantics.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      id: z.string(),
      alt: z.literal('json').default('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().default(true).exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      attachments: z
        .array(AttachmentSchema)
        .meta({
          description:
            'A list of media attachments associated with this item. As a convenience, you can refer to attachments in your HTML payloads with the attachment or cid scheme. For example:  \n- attachment: <img src="attachment:attachment_index"> where attachment_index is the 0-based index of this array. \n- cid: <img src="cid:attachment_id"> where attachment_id is the ID of the attachment.',
        })
        .exactOptional(),
      bundleId: z
        .string()
        .meta({
          description:
            'The bundle ID for this item. Services can specify a bundleId to group many items together. They appear under a single top-level item on the device.',
        })
        .exactOptional(),
      canonicalUrl: z
        .string()
        .meta({
          description:
            'A canonical URL pointing to the canonical/high quality version of the data represented by the timeline item.',
        })
        .exactOptional(),
      created: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time at which this item was created, formatted according to RFC 3339.',
        })
        .exactOptional(),
      creator: ContactSchema.exactOptional(),
      displayTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            "The time that should be displayed when this item is viewed in the timeline, formatted according to RFC 3339. This user's timeline is sorted chronologically on display time, so this will also determine where the item is displayed in the timeline. If not set by the service, the display time defaults to the updated time.",
        })
        .exactOptional(),
      etag: z.string().meta({ description: 'ETag for this item.' }).exactOptional(),
      html: z
        .string()
        .meta({
          description:
            "HTML content for this item. If both text and html are provided for an item, the html will be rendered in the timeline.\nAllowed HTML elements - You can use these elements in your timeline cards.\n \n- Headers: h1, h2, h3, h4, h5, h6 \n- Images: img \n- Lists: li, ol, ul \n- HTML5 semantics: article, aside, details, figure, figcaption, footer, header, nav, section, summary, time \n- Structural: blockquote, br, div, hr, p, span \n- Style: b, big, center, em, i, u, s, small, strike, strong, style, sub, sup \n- Tables: table, tbody, td, tfoot, th, thead, tr  \nBlocked HTML elements: These elements and their contents are removed from HTML payloads.\n \n- Document headers: head, title \n- Embeds: audio, embed, object, source, video \n- Frames: frame, frameset \n- Scripting: applet, script  \nOther elements: Any elements that aren't listed are removed, but their contents are preserved.",
        })
        .exactOptional(),
      inReplyTo: z
        .string()
        .meta({
          description:
            'If this item was generated as a reply to another item, this field will be set to the ID of the item being replied to. This can be used to attach a reply to the appropriate conversation or post.',
        })
        .exactOptional(),
      isBundleCover: z
        .boolean()
        .meta({
          description:
            'Whether this item is a bundle cover.\n\nIf an item is marked as a bundle cover, it will be the entry point to the bundle of items that have the same bundleId as that item. It will be shown only on the main timeline — not within the opened bundle.\n\nOn the main timeline, items that are shown are:  \n- Items that have isBundleCover set to true  \n- Items that do not have a bundleId  In a bundle sub-timeline, items that are shown are:  \n- Items that have the bundleId in question AND isBundleCover set to false',
        })
        .exactOptional(),
      isDeleted: z
        .boolean()
        .meta({
          description:
            'When true, indicates this item is deleted, and only the ID property is set.',
        })
        .exactOptional(),
      isPinned: z
        .boolean()
        .meta({
          description:
            'When true, indicates this item is pinned, which means it\'s grouped alongside "active" items like navigation and hangouts, on the opposite side of the home screen from historical (non-pinned) timeline items. You can allow the user to toggle the value of this property with the TOGGLE_PINNED built-in menu item.',
        })
        .exactOptional(),
      kind: z
        .string()
        .default('mirror#timelineItem')
        .meta({ description: 'The type of resource. This is always mirror#timelineItem.' })
        .exactOptional(),
      location: LocationSchema.exactOptional(),
      menuItems: z
        .array(MenuItemSchema)
        .meta({
          description:
            'A list of menu items that will be presented to the user when this item is selected in the timeline.',
        })
        .exactOptional(),
      notification: NotificationConfigSchema.exactOptional(),
      pinScore: z
        .int32()
        .meta({
          description:
            'For pinned items, this determines the order in which the item is displayed in the timeline, with a higher score appearing closer to the clock. Note: setting this field is currently not supported.',
        })
        .exactOptional(),
      recipients: z
        .array(ContactSchema)
        .meta({ description: 'A list of users or groups that this item has been shared with.' })
        .exactOptional(),
      selfLink: z
        .string()
        .meta({ description: 'A URL that can be used to retrieve this item.' })
        .exactOptional(),
      sourceItemId: z
        .string()
        .meta({
          description:
            'Opaque string you can use to map a timeline item to data in your own service.',
        })
        .exactOptional(),
      speakableText: z
        .string()
        .meta({
          description:
            'The speakable version of the content of this item. Along with the READ_ALOUD menu item, use this field to provide text that would be clearer when read aloud, or to provide extended information to what is displayed visually on Glass.\n\nGlassware should also specify the speakableType field, which will be spoken before this text in cases where the additional context is useful, for example when the user requests that the item be read aloud following a notification.',
        })
        .exactOptional(),
      speakableType: z
        .string()
        .meta({
          description:
            'A speakable description of the type of this item. This will be announced to the user prior to reading the content of the item in cases where the additional context is useful, for example when the user requests that the item be read aloud following a notification.\n\nThis should be a short, simple noun phrase such as "Email", "Text message", or "Daily Planet News Update".\n\nGlassware are encouraged to populate this field for every timeline item, even if the item does not contain speakableText or text so that the user can learn the type of the item without looking at the screen.',
        })
        .exactOptional(),
      text: z.string().meta({ description: 'Text content of this item.' }).exactOptional(),
      title: z.string().meta({ description: 'The title of this item.' }).exactOptional(),
      updated: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The time at which this item was last modified, formatted according to RFC 3339.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTimelineItemIdAttachments = os
  .route({
    method: 'GET',
    path: '/timeline/{itemId}/attachments',
    tags: ['timeline'],
    description: 'Returns a list of attachments for a timeline item.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      itemId: z.string(),
      alt: z.literal('json').default('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().default(true).exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTimelineItemIdAttachments = os
  .route({
    method: 'POST',
    path: '/timeline/{itemId}/attachments',
    tags: ['timeline'],
    description: 'Adds a new attachment to a timeline item.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      itemId: z.string(),
      alt: z.literal('json').default('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().default(true).exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTimelineItemIdAttachmentsAttachmentId = os
  .route({
    method: 'GET',
    path: '/timeline/{itemId}/attachments/{attachmentId}',
    tags: ['timeline'],
    description: 'Retrieves an attachment on a timeline item by item ID and attachment ID.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      itemId: z.string(),
      attachmentId: z.string(),
      alt: z.literal('json').default('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().default(true).exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTimelineItemIdAttachmentsAttachmentId = os
  .route({
    method: 'DELETE',
    path: '/timeline/{itemId}/attachments/{attachmentId}',
    tags: ['timeline'],
    description: 'Deletes an attachment from a timeline item.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      itemId: z.string(),
      attachmentId: z.string(),
      alt: z.literal('json').default('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().default(true).exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
