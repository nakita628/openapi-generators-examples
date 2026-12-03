import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AttachmentSchema,
  ContactSchema,
  LocationSchema,
  MenuItemSchema,
  NotificationConfigSchema,
} from '../components'

const t = initTRPC.create()

export const timelineRouter = t.router({
  getTimeline: t.procedure
    .input(
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bundleId: z.string().exactOptional(),
        includeDeleted: z.boolean().exactOptional(),
        maxResults: z.int().exactOptional(),
        orderBy: z.enum(['displayTime', 'writeTime']).exactOptional(),
        pageToken: z.string().exactOptional(),
        pinnedOnly: z.boolean().exactOptional(),
        sourceItemId: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimeline: t.procedure
    .input(
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimelineId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        id: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTimelineId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        id: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTimelineId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        id: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTimelineId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        id: z.string(),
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
            description:
              'The time at which this item was created, formatted according to RFC 3339.',
          })
          .exactOptional(),
        creator: ContactSchema.meta({
          description: 'The user or group that created this item.',
        }).exactOptional(),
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
        location: LocationSchema.meta({
          description: 'The geographic location associated with this item.',
        }).exactOptional(),
        menuItems: z
          .array(MenuItemSchema)
          .meta({
            description:
              'A list of menu items that will be presented to the user when this item is selected in the timeline.',
          })
          .exactOptional(),
        notification: NotificationConfigSchema.meta({
          description:
            'Controls how notifications for this item are presented on the device. If this is missing, no notification will be generated.',
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimelineItemIdAttachments: t.procedure
    .input(
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        itemId: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimelineItemIdAttachments: t.procedure
    .input(
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        itemId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimelineItemIdAttachmentsAttachmentId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        itemId: z.string(),
        attachmentId: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTimelineItemIdAttachmentsAttachmentId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        itemId: z.string(),
        attachmentId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
