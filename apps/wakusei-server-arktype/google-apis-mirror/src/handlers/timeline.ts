import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'bundleId?': type('string'),
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orderBy?': type("'displayTime' | 'writeTime'"),
      'pageToken?': type('string'),
      'pinnedOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sourceItemId?': type('string'),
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
    type({
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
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
    type({
      id: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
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
    type({
      id: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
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
    type({
      id: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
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
    type({
      id: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'attachments?': type(AttachmentSchema)
        .array()
        .describe(
          'A list of media attachments associated with this item. As a convenience, you can refer to attachments in your HTML payloads with the attachment or cid scheme. For example:  \n- attachment: <img src="attachment:attachment_index"> where attachment_index is the 0-based index of this array. \n- cid: <img src="cid:attachment_id"> where attachment_id is the ID of the attachment.',
        ),
      'bundleId?': type('string').describe(
        'The bundle ID for this item. Services can specify a bundleId to group many items together. They appear under a single top-level item on the device.',
      ),
      'canonicalUrl?': type('string').describe(
        'A canonical URL pointing to the canonical/high quality version of the data represented by the timeline item.',
      ),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time at which this item was created, formatted according to RFC 3339.'),
      'creator?': ContactSchema,
      'displayTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "The time that should be displayed when this item is viewed in the timeline, formatted according to RFC 3339. This user's timeline is sorted chronologically on display time, so this will also determine where the item is displayed in the timeline. If not set by the service, the display time defaults to the updated time.",
      ),
      'etag?': type('string').describe('ETag for this item.'),
      'html?': type('string').describe(
        "HTML content for this item. If both text and html are provided for an item, the html will be rendered in the timeline.\nAllowed HTML elements - You can use these elements in your timeline cards.\n \n- Headers: h1, h2, h3, h4, h5, h6 \n- Images: img \n- Lists: li, ol, ul \n- HTML5 semantics: article, aside, details, figure, figcaption, footer, header, nav, section, summary, time \n- Structural: blockquote, br, div, hr, p, span \n- Style: b, big, center, em, i, u, s, small, strike, strong, style, sub, sup \n- Tables: table, tbody, td, tfoot, th, thead, tr  \nBlocked HTML elements: These elements and their contents are removed from HTML payloads.\n \n- Document headers: head, title \n- Embeds: audio, embed, object, source, video \n- Frames: frame, frameset \n- Scripting: applet, script  \nOther elements: Any elements that aren't listed are removed, but their contents are preserved.",
      ),
      'inReplyTo?': type('string').describe(
        'If this item was generated as a reply to another item, this field will be set to the ID of the item being replied to. This can be used to attach a reply to the appropriate conversation or post.',
      ),
      'isBundleCover?': type('boolean').describe(
        'Whether this item is a bundle cover.\n\nIf an item is marked as a bundle cover, it will be the entry point to the bundle of items that have the same bundleId as that item. It will be shown only on the main timeline — not within the opened bundle.\n\nOn the main timeline, items that are shown are:  \n- Items that have isBundleCover set to true  \n- Items that do not have a bundleId  In a bundle sub-timeline, items that are shown are:  \n- Items that have the bundleId in question AND isBundleCover set to false',
      ),
      'isDeleted?': type('boolean').describe(
        'When true, indicates this item is deleted, and only the ID property is set.',
      ),
      'isPinned?': type('boolean').describe(
        'When true, indicates this item is pinned, which means it\'s grouped alongside "active" items like navigation and hangouts, on the opposite side of the home screen from historical (non-pinned) timeline items. You can allow the user to toggle the value of this property with the TOGGLE_PINNED built-in menu item.',
      ),
      'kind?': type('string').describe('The type of resource. This is always mirror#timelineItem.'),
      'location?': LocationSchema,
      'menuItems?': type(MenuItemSchema)
        .array()
        .describe(
          'A list of menu items that will be presented to the user when this item is selected in the timeline.',
        ),
      'notification?': NotificationConfigSchema,
      'pinScore?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'For pinned items, this determines the order in which the item is displayed in the timeline, with a higher score appearing closer to the clock. Note: setting this field is currently not supported.',
      ),
      'recipients?': type(ContactSchema)
        .array()
        .describe('A list of users or groups that this item has been shared with.'),
      'selfLink?': type('string').describe('A URL that can be used to retrieve this item.'),
      'sourceItemId?': type('string').describe(
        'Opaque string you can use to map a timeline item to data in your own service.',
      ),
      'speakableText?': type('string').describe(
        'The speakable version of the content of this item. Along with the READ_ALOUD menu item, use this field to provide text that would be clearer when read aloud, or to provide extended information to what is displayed visually on Glass.\n\nGlassware should also specify the speakableType field, which will be spoken before this text in cases where the additional context is useful, for example when the user requests that the item be read aloud following a notification.',
      ),
      'speakableType?': type('string').describe(
        'A speakable description of the type of this item. This will be announced to the user prior to reading the content of the item in cases where the additional context is useful, for example when the user requests that the item be read aloud following a notification.\n\nThis should be a short, simple noun phrase such as "Email", "Text message", or "Daily Planet News Update".\n\nGlassware are encouraged to populate this field for every timeline item, even if the item does not contain speakableText or text so that the user can learn the type of the item without looking at the screen.',
      ),
      'text?': type('string').describe('Text content of this item.'),
      'title?': type('string').describe('The title of this item.'),
      'updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time at which this item was last modified, formatted according to RFC 3339.'),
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
    type({
      itemId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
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
    type({
      itemId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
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
    type({
      itemId: type('string'),
      attachmentId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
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
    type({
      itemId: type('string'),
      attachmentId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
