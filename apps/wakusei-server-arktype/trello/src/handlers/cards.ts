import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ActionSchema,
  AttachmentFieldsSchema,
  AttachmentSchema,
  CardFieldsSchema,
  CardSchema,
  CheckItemSchema,
  CustomFieldItemsSchema,
  PosStringOrNumberSchema,
  TrelloIDSchema,
} from '../components'

export const postCards = os
  .route({
    method: 'POST',
    path: '/cards',
    summary: 'Create a new Card',
    description:
      'Create a new card. Query parameters may also be replaced with a JSON request body instead.',
    successDescription: 'Success',
  })
  .input(
    type({
      'name?': type('string'),
      'desc?': type('string'),
      'pos?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type("'top' | 'bottom'"),
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            })
            .pipe(
              type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .atLeast(0),
            ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'due?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'start?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      'dueComplete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      idList: TrelloIDSchema,
      'idMembers?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TrelloIDSchema).array(),
      ),
      'idLabels?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TrelloIDSchema).array(),
      ),
      'urlSource?': type('string.url'),
      'fileSource?': type('File'),
      'mimeType?': type('string'),
      'idCardSource?': TrelloIDSchema,
      'keepFromSource?': type(
        "'all' | 'attachments' | 'checklists' | 'comments' | 'customFields' | 'due' | 'start' | 'labels' | 'members' | 'start' | 'stickers'",
      ),
      'address?': type('string'),
      'locationName?': type('string'),
      'coordinates?': type('string'),
      'cardRole?': type("'separator' | 'board' | 'mirror' | 'link' | null"),
    }),
  )
  .output(CardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsId = os
  .route({
    method: 'GET',
    path: '/cards/{id}',
    summary: 'Get a Card',
    description: 'Get a card by its ID',
    successDescription: 'Success',
  })
  .input(
    type({
      id: TrelloIDSchema,
      'fields?': type('string'),
      'actions?': type('string'),
      'attachments?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type("'cover'"),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'attachment_fields?': type('string'),
      'members?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'member_fields?': type('string'),
      'membersVoted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'memberVoted_fields?': type('string'),
      'checkItemStates?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'checklists?': type('string'),
      'checklist_fields?': type('string'),
      'board?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'board_fields?': type('string'),
      'list?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pluginData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stickers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sticker_fields?': type('string'),
      'customFieldItems?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(CardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCardsId = os
  .route({
    method: 'PUT',
    path: '/cards/{id}',
    summary: 'Update a Card',
    description:
      'Update a card. Query parameters may also be replaced with a JSON request body instead.',
    successDescription: 'Success',
  })
  .input(
    type({
      id: TrelloIDSchema,
      'name?': type('string'),
      'desc?': type('string'),
      'closed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'idMembers?': TrelloIDSchema,
      'idAttachmentCover?': TrelloIDSchema,
      'idList?': TrelloIDSchema,
      'idLabels?': TrelloIDSchema,
      'idBoard?': TrelloIDSchema,
      'pos?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type("'top' | 'bottom'"),
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            })
            .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'due?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      'start?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      'dueComplete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'subscribed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'address?': type('string'),
      'locationName?': type('string'),
      'coordinates?': type('string'),
      'cover?': type({
        'value?': type({
          'color?': type(
            "'pink' | 'yellow' | 'lime' | 'blue' | 'black' | 'orange' | 'red' | 'purple' | 'sky' | 'green'",
          ).describe('One of: `pink, yellow, lime, blue, black, orange, red, purple, sky, green`'),
          'brightness?': type("'dark' | 'light'").describe(
            'Determines whether the text on the cover should be dark or light. Setting it to `light` will make the text on the card cover dark. And vice versa, setting it to dark will make the text on the card cover light',
          ),
          'url?': type('string.url').describe(
            'Used if making an image the cover. Only Unsplash URLs (https://images.unsplash.com/) work.',
          ),
        }).describe(
          "An object containing information regarding the card's cover \n `brightness` can be sent alongside any of the other parameters, but all of the other parameters are mutually exclusive; you can not have the cover be a color and an `idAttachment` at the same time.",
        ),
      }),
    }),
  )
  .output(CardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardsId = os
  .route({
    method: 'DELETE',
    path: '/cards/{id}',
    summary: 'Delete a Card',
    description: 'Delete a Card',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdField = os
  .route({
    method: 'GET',
    path: '/cards/{id}/{field}',
    summary: 'Get a field on a Card',
    description: 'Get a specific property of a card',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, field: CardFieldsSchema }))
  .output(CardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdActions = os
  .route({
    method: 'GET',
    path: '/cards/{id}/actions',
    summary: 'Get Actions on a Card',
    description:
      'List the Actions on a Card. See [Nested Resources](/cloud/trello/guides/rest-api/nested-resources/) for more information.',
    successDescription: 'Success',
  })
  .input(
    type({
      id: TrelloIDSchema,
      'filter?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number <= 19'),
    }),
  )
  .output(type(ActionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdAttachments = os
  .route({
    method: 'GET',
    path: '/cards/{id}/attachments',
    summary: 'Get Attachments on a Card',
    description: 'List the attachments on a card',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, 'fields?': type('string'), 'filter?': type('string') }))
  .output(type(AttachmentSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsIdAttachments = os
  .route({
    method: 'POST',
    path: '/cards/{id}/attachments',
    summary: 'Create Attachment On Card',
    description:
      'Create an Attachment to a Card. See https://glitch.com/~trello-attachments-api for code examples. You may need to remix the project in order to view it.',
    successDescription: 'Success',
  })
  .input(
    type({
      id: TrelloIDSchema,
      'name?': type('string'),
      'file?': type('File'),
      'mimeType?': type('string'),
      'url?': type('string'),
      'setCover?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(AttachmentSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdAttachmentsIdAttachment = os
  .route({
    method: 'GET',
    path: '/cards/{id}/attachments/{idAttachment}',
    summary: 'Get an Attachment on a Card',
    description: 'Get a specific Attachment on a Card.',
    successDescription: 'Success',
  })
  .input(
    type({
      id: TrelloIDSchema,
      idAttachment: TrelloIDSchema,
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AttachmentFieldsSchema).array(),
        ),
      ),
    }),
  )
  .output(type(AttachmentSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardsIdAttachmentsIdAttachment = os
  .route({
    method: 'DELETE',
    path: '/cards/{id}/attachments/{idAttachment}',
    summary: 'Delete an Attachment on a Card',
    description: 'Delete an Attachment',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, idAttachment: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdBoard = os
  .route({
    method: 'GET',
    path: '/cards/{id}/board',
    summary: 'Get the Board the Card is on',
    description: 'Get the board a card is on',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, 'fields?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdCheckItemStates = os
  .route({
    method: 'GET',
    path: '/cards/{id}/checkItemStates',
    summary: 'Get checkItems on a Card',
    description: 'Get the completed checklist items on a card',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, 'fields?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdChecklists = os
  .route({
    method: 'GET',
    path: '/cards/{id}/checklists',
    summary: 'Get Checklists on a Card',
    description: 'Get the checklists on a card',
    successDescription: 'Success',
  })
  .input(
    type({
      id: TrelloIDSchema,
      'checkItems?': type("'all' | 'none'"),
      'checkItem_fields?': type(
        "'name' | 'nameData' | 'pos' | 'state' | 'type' | 'due' | 'dueReminder' | 'idMember'",
      ),
      'filter?': type("'all' | 'none'"),
      'fields?': type("'all' | 'name' | 'nameData' | 'pos' | 'state' | 'type'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsIdChecklists = os
  .route({
    method: 'POST',
    path: '/cards/{id}/checklists',
    summary: 'Create Checklist on a Card',
    description: 'Create a new checklist on a card',
    successDescription: 'Success',
  })
  .input(
    type({
      id: TrelloIDSchema,
      'name?': type('string'),
      'idChecklistSource?': TrelloIDSchema,
      'pos?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdCheckItemIdCheckItem = os
  .route({
    method: 'GET',
    path: '/cards/{id}/checkItem/{idCheckItem}',
    summary: 'Get checkItem on a Card',
    description: 'Get a specific checkItem on a card',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema, 'fields?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCardsIdCheckItemIdCheckItem = os
  .route({
    method: 'PUT',
    path: '/cards/{id}/checkItem/{idCheckItem}',
    summary: 'Update a checkItem on a Card',
    description: 'Update an item in a checklist on a card.',
    successDescription: 'Success',
  })
  .input(
    type({
      id: TrelloIDSchema,
      idCheckItem: TrelloIDSchema,
      'name?': type('string'),
      'state?': type("'complete' | 'incomplete'"),
      'idChecklist?': TrelloIDSchema,
      'pos?': PosStringOrNumberSchema,
      'due?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'dueReminder?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
      'idMember?': TrelloIDSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardsIdCheckItemIdCheckItem = os
  .route({
    method: 'DELETE',
    path: '/cards/{id}/checkItem/{idCheckItem}',
    summary: 'Delete checkItem on a Card',
    description: 'Delete a checklist item',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdList = os
  .route({
    method: 'GET',
    path: '/cards/{id}/list',
    summary: 'Get the List of a Card',
    description: 'Get the list a card is in',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, 'fields?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdMembers = os
  .route({
    method: 'GET',
    path: '/cards/{id}/members',
    summary: 'Get the Members of a Card',
    description: 'Get the members on a card',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, 'fields?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdMembersVoted = os
  .route({
    method: 'GET',
    path: '/cards/{id}/membersVoted',
    summary: 'Get Members who have voted on a Card',
    description: 'Get the members who have voted on a card',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, 'fields?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsIdMembersVoted = os
  .route({
    method: 'POST',
    path: '/cards/{id}/membersVoted',
    summary: 'Add Member vote to Card',
    description: 'Vote on the card for a given member.',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, value: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdPluginData = os
  .route({
    method: 'GET',
    path: '/cards/{id}/pluginData',
    summary: 'Get pluginData on a Card',
    description: 'Get any shared pluginData on a card.',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdStickers = os
  .route({
    method: 'GET',
    path: '/cards/{id}/stickers',
    summary: 'Get Stickers on a Card',
    description: 'Get the stickers on a card',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, 'fields?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsIdStickers = os
  .route({
    method: 'POST',
    path: '/cards/{id}/stickers',
    summary: 'Add a Sticker to a Card',
    description: 'Add a sticker to a card',
    successDescription: 'Success',
  })
  .input(
    type({
      id: TrelloIDSchema,
      image: type('string'),
      top: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(
          type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .atLeast(-60)
            .atMost(100),
        ),
      left: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(
          type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .atLeast(-60)
            .atMost(100),
        ),
      zIndex: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rotate?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(
          type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .atLeast(0)
            .atMost(360),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdStickersIdSticker = os
  .route({
    method: 'GET',
    path: '/cards/{id}/stickers/{idSticker}',
    summary: 'Get a Sticker on a Card',
    description: 'Get a specific sticker on a card',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, idSticker: TrelloIDSchema, 'fields?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCardsIdStickersIdSticker = os
  .route({
    method: 'PUT',
    path: '/cards/{id}/stickers/{idSticker}',
    summary: 'Update a Sticker on a Card',
    description: 'Update a sticker on a card',
    successDescription: 'Success',
  })
  .input(
    type({
      id: TrelloIDSchema,
      idSticker: TrelloIDSchema,
      top: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(
          type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .atLeast(-60)
            .atMost(100),
        ),
      left: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(
          type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .atLeast(-60)
            .atMost(100),
        ),
      zIndex: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rotate?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(
          type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .atLeast(0)
            .atMost(360),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardsIdStickersIdSticker = os
  .route({
    method: 'DELETE',
    path: '/cards/{id}/stickers/{idSticker}',
    summary: 'Delete a Sticker on a Card',
    description: 'Remove a sticker from the card',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, idSticker: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCardsIdActionsIdActionComments = os
  .route({
    method: 'PUT',
    path: '/cards/{id}/actions/{idAction}/comments',
    summary: 'Update Comment Action on a Card',
    description: 'Update an existing comment',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, idAction: TrelloIDSchema, text: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardsIdActionsIdActionComments = os
  .route({
    method: 'DELETE',
    path: '/cards/{id}/actions/{idAction}/comments',
    summary: 'Delete a comment on a Card',
    description: 'Delete a comment',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, idAction: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCardsIdCardCustomFieldIdCustomFieldItem = os
  .route({
    method: 'PUT',
    path: '/cards/{idCard}/customField/{idCustomField}/item',
    summary: 'Update Custom Field item on Card',
    description:
      'Setting, updating, and removing the value for a Custom Field on a card. For more details on updating custom fields check out the [Getting Started With Custom Fields](/cloud/trello/guides/rest-api/getting-started-with-custom-fields/)',
    successDescription: 'Success',
  })
  .input(type({ idCard: TrelloIDSchema, idCustomField: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCardsIdCardCustomFields = os
  .route({
    method: 'PUT',
    path: '/cards/{idCard}/customFields',
    summary: 'Update Multiple Custom Field items on Card',
    description:
      'Setting, updating, and removing the values for multiple Custom Fields on a card. For more details on updating custom fields check out the [Getting Started With Custom Fields](/cloud/trello/guides/rest-api/getting-started-with-custom-fields/)',
    successDescription: 'Success',
  })
  .input(
    type({
      'customFieldItems?': type(
        type({
          'idCustomField?': type('unknown').describe('The ID of the Custom Field'),
          'value?': type({
            'text?': 'string',
            'checked?': 'boolean',
            'date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'number?': 'string',
          }).describe(
            "An object containing the key and value to set for the card's Custom Field value. The key used to set the value should match the type of Custom Field defined. This is optional if Custom Field is list type.",
          ),
          'idValue?': type('unknown').describe(
            'The ID of the option for the list type Custom Field. This is optional if Custom Field is not list type.',
          ),
        }),
      )
        .array()
        .describe(
          'An array of objects containing the custom field ID, key and value, and ID of list type option.',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdCustomFieldItems = os
  .route({
    method: 'GET',
    path: '/cards/{id}/customFieldItems',
    summary: 'Get Custom Field Items for a Card',
    description: 'Get the custom field items for a card.',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema }))
  .output(type(CustomFieldItemsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsIdActionsComments = os
  .route({
    method: 'POST',
    path: '/cards/{id}/actions/comments',
    summary: 'Add a new comment to a Card',
    description: 'Add a new comment to a card',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, text: type('string') }))
  .output(ActionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsIdIdLabels = os
  .route({
    method: 'POST',
    path: '/cards/{id}/idLabels',
    summary: 'Add a Label to a Card',
    description: 'Add a label to a card',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, 'value?': TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsIdIdMembers = os
  .route({
    method: 'POST',
    path: '/cards/{id}/idMembers',
    summary: 'Add a Member to a Card',
    description: 'Add a member to a card',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, 'value?': TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsIdLabels = os
  .route({
    method: 'POST',
    path: '/cards/{id}/labels',
    summary: 'Create a new Label on a Card',
    description: 'Create a new label for the board and add it to the given card.',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, color: type('string'), 'name?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsIdMarkAssociatedNotificationsRead = os
  .route({
    method: 'POST',
    path: '/cards/{id}/markAssociatedNotificationsRead',
    summary: "Mark a Card's Notifications as read",
    description: 'Mark notifications about this card as read',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardsIdIdLabelsIdLabel = os
  .route({
    method: 'DELETE',
    path: '/cards/{id}/idLabels/{idLabel}',
    summary: 'Remove a Label from a Card',
    description: 'Remove a label from a card',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, idLabel: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardsIdIdMembersIdMember = os
  .route({
    method: 'DELETE',
    path: '/cards/{id}/idMembers/{idMember}',
    summary: 'Remove a Member from a Card',
    description: 'Remove a member from a card',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardsIdMembersVotedIdMember = os
  .route({
    method: 'DELETE',
    path: '/cards/{id}/membersVoted/{idMember}',
    summary: "Remove a Member's Vote on a Card",
    description: "Remove a member's vote from a card",
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCardsIdCardChecklistIdChecklistCheckItemIdCheckItem = os
  .route({
    method: 'PUT',
    path: '/cards/{idCard}/checklist/{idChecklist}/checkItem/{idCheckItem}',
    summary: 'Update Checkitem on Checklist on Card',
    description: 'Update an item in a checklist on a card.',
    successDescription: 'Success',
  })
  .input(
    type({
      idCard: TrelloIDSchema,
      idCheckItem: TrelloIDSchema,
      idChecklist: TrelloIDSchema,
      'pos?': PosStringOrNumberSchema,
    }),
  )
  .output(CheckItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardsIdChecklistsIdChecklist = os
  .route({
    method: 'DELETE',
    path: '/cards/{id}/checklists/{idChecklist}',
    summary: 'Delete a Checklist on a Card',
    description: 'Delete a checklist from a card',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, idChecklist: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
