import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      name: z.string().exactOptional(),
      desc: z.string().exactOptional(),
      pos: z
        .union([
          z.enum(['top', 'bottom']),
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(0),
          ),
        ])
        .exactOptional(),
      due: z.iso.date().exactOptional(),
      start: z.iso.date().nullable().exactOptional(),
      dueComplete: z.stringbool().exactOptional(),
      idList: TrelloIDSchema,
      idMembers: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.union([TrelloIDSchema])),
        )
        .exactOptional(),
      idLabels: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.union([TrelloIDSchema])),
        )
        .exactOptional(),
      urlSource: z.url().exactOptional(),
      fileSource: z.file().exactOptional(),
      mimeType: z.string().exactOptional(),
      idCardSource: TrelloIDSchema.exactOptional(),
      keepFromSource: z
        .enum([
          'all',
          'attachments',
          'checklists',
          'comments',
          'customFields',
          'due',
          'start',
          'labels',
          'members',
          'start',
          'stickers',
        ])
        .default('all')
        .exactOptional(),
      address: z.string().exactOptional(),
      locationName: z.string().exactOptional(),
      coordinates: z.string().exactOptional(),
      cardRole: z.enum(['separator', 'board', 'mirror', 'link']).nullable().exactOptional(),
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
    z.object({
      id: TrelloIDSchema,
      fields: z.string().exactOptional(),
      actions: z.string().exactOptional(),
      attachments: z
        .union([z.literal('cover'), z.stringbool()])
        .default(false)
        .exactOptional(),
      attachment_fields: z.string().default('all').exactOptional(),
      members: z.stringbool().default(false).exactOptional(),
      member_fields: z.string().exactOptional(),
      membersVoted: z.stringbool().default(false).exactOptional(),
      memberVoted_fields: z.string().exactOptional(),
      checkItemStates: z.stringbool().default(false).exactOptional(),
      checklists: z.string().default('none').exactOptional(),
      checklist_fields: z.string().default('all').exactOptional(),
      board: z.stringbool().default(false).exactOptional(),
      board_fields: z.string().exactOptional(),
      list: z.stringbool().default(false).exactOptional(),
      pluginData: z.stringbool().default(false).exactOptional(),
      stickers: z.stringbool().default(false).exactOptional(),
      sticker_fields: z.string().default('all').exactOptional(),
      customFieldItems: z.stringbool().default(false).exactOptional(),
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
    z.object({
      id: TrelloIDSchema,
      name: z.string().exactOptional(),
      desc: z.string().exactOptional(),
      closed: z.stringbool().exactOptional(),
      idMembers: TrelloIDSchema.exactOptional(),
      idAttachmentCover: TrelloIDSchema.exactOptional(),
      idList: TrelloIDSchema.exactOptional(),
      idLabels: TrelloIDSchema.exactOptional(),
      idBoard: TrelloIDSchema.exactOptional(),
      pos: z
        .union([
          z.enum(['top', 'bottom']),
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          ),
        ])
        .exactOptional(),
      due: z.iso.date().nullable().exactOptional(),
      start: z.iso.date().nullable().exactOptional(),
      dueComplete: z.stringbool().exactOptional(),
      subscribed: z.stringbool().exactOptional(),
      address: z.string().exactOptional(),
      locationName: z.string().exactOptional(),
      coordinates: z.string().exactOptional(),
      cover: z
        .object({
          value: z
            .object({
              color: z
                .enum([
                  'pink',
                  'yellow',
                  'lime',
                  'blue',
                  'black',
                  'orange',
                  'red',
                  'purple',
                  'sky',
                  'green',
                ])
                .meta({
                  description:
                    'One of: `pink, yellow, lime, blue, black, orange, red, purple, sky, green`',
                  examples: ['pink'],
                })
                .exactOptional(),
              brightness: z
                .enum(['dark', 'light'])
                .meta({
                  description:
                    'Determines whether the text on the cover should be dark or light. Setting it to `light` will make the text on the card cover dark. And vice versa, setting it to dark will make the text on the card cover light',
                })
                .exactOptional(),
              url: z
                .url()
                .meta({
                  description:
                    'Used if making an image the cover. Only Unsplash URLs (https://images.unsplash.com/) work.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                "An object containing information regarding the card's cover \n `brightness` can be sent alongside any of the other parameters, but all of the other parameters are mutually exclusive; you can not have the cover be a color and an `idAttachment` at the same time.",
            })
            .exactOptional(),
        })
        .exactOptional(),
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
  .input(z.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdField = os
  .route({
    method: 'GET',
    path: '/cards/{id}/{field}',
    summary: 'Get a field on a Card',
    description: 'Get a specific property of a card',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, field: CardFieldsSchema }))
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
    z.object({
      id: TrelloIDSchema,
      filter: z.string().default('commentCard, updateCard:idList').exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().max(19),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .output(z.array(ActionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdAttachments = os
  .route({
    method: 'GET',
    path: '/cards/{id}/attachments',
    summary: 'Get Attachments on a Card',
    description: 'List the attachments on a card',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      fields: z.string().default('all').exactOptional(),
      filter: z.string().default('false').exactOptional(),
    }),
  )
  .output(z.array(z.xor([AttachmentSchema])))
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
    z.object({
      id: TrelloIDSchema,
      name: z.string().exactOptional(),
      file: z.file().exactOptional(),
      mimeType: z.string().exactOptional(),
      url: z.string().exactOptional(),
      setCover: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.array(z.xor([AttachmentSchema])))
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
    z.object({
      id: TrelloIDSchema,
      idAttachment: TrelloIDSchema,
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.union([AttachmentFieldsSchema])),
            )
            .default(['all']),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(z.xor([AttachmentSchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardsIdAttachmentsIdAttachment = os
  .route({
    method: 'DELETE',
    path: '/cards/{id}/attachments/{idAttachment}',
    summary: 'Delete an Attachment on a Card',
    description: 'Delete an Attachment',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, idAttachment: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdBoard = os
  .route({
    method: 'GET',
    path: '/cards/{id}/board',
    summary: 'Get the Board the Card is on',
    description: 'Get the board a card is on',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, fields: z.string().default('all').exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdCheckItemStates = os
  .route({
    method: 'GET',
    path: '/cards/{id}/checkItemStates',
    summary: 'Get checkItems on a Card',
    description: 'Get the completed checklist items on a card',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, fields: z.string().default('all').exactOptional() }))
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
    z.object({
      id: TrelloIDSchema,
      checkItems: z.enum(['all', 'none']).default('all').exactOptional(),
      checkItem_fields: z
        .enum(['name', 'nameData', 'pos', 'state', 'type', 'due', 'dueReminder', 'idMember'])
        .exactOptional(),
      filter: z.enum(['all', 'none']).default('all').exactOptional(),
      fields: z
        .enum(['all', 'name', 'nameData', 'pos', 'state', 'type'])
        .default('all')
        .exactOptional(),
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
    z.object({
      id: TrelloIDSchema,
      name: z.string().exactOptional(),
      idChecklistSource: TrelloIDSchema.exactOptional(),
      pos: z.string().exactOptional(),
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
  .input(
    z.object({
      id: TrelloIDSchema,
      idCheckItem: TrelloIDSchema,
      fields: z
        .string()
        .default('name,nameData,pos,state,due,dueReminder,idMember')
        .exactOptional(),
    }),
  )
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
    z.object({
      id: TrelloIDSchema,
      idCheckItem: TrelloIDSchema,
      name: z.string().exactOptional(),
      state: z.enum(['complete', 'incomplete']).exactOptional(),
      idChecklist: TrelloIDSchema.exactOptional(),
      pos: PosStringOrNumberSchema.exactOptional(),
      due: z.iso.date().exactOptional(),
      dueReminder: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .nullable(),
        )
        .exactOptional(),
      idMember: TrelloIDSchema.exactOptional(),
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
  .input(z.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdList = os
  .route({
    method: 'GET',
    path: '/cards/{id}/list',
    summary: 'Get the List of a Card',
    description: 'Get the list a card is in',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, fields: z.string().default('all').exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdMembers = os
  .route({
    method: 'GET',
    path: '/cards/{id}/members',
    summary: 'Get the Members of a Card',
    description: 'Get the members on a card',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      fields: z.string().default('avatarHash,fullName,initials,username').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdMembersVoted = os
  .route({
    method: 'GET',
    path: '/cards/{id}/membersVoted',
    summary: 'Get Members who have voted on a Card',
    description: 'Get the members who have voted on a card',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      fields: z.string().default('avatarHash,fullName,initials,username').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsIdMembersVoted = os
  .route({
    method: 'POST',
    path: '/cards/{id}/membersVoted',
    summary: 'Add Member vote to Card',
    description: 'Vote on the card for a given member.',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, value: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdPluginData = os
  .route({
    method: 'GET',
    path: '/cards/{id}/pluginData',
    summary: 'Get pluginData on a Card',
    description: 'Get any shared pluginData on a card.',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdStickers = os
  .route({
    method: 'GET',
    path: '/cards/{id}/stickers',
    summary: 'Get Stickers on a Card',
    description: 'Get the stickers on a card',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, fields: z.string().default('all').exactOptional() }))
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
    z.object({
      id: TrelloIDSchema,
      image: z.string(),
      top: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32().min(-60).max(100),
      ),
      left: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32().min(-60).max(100),
      ),
      zIndex: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      rotate: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32().min(0).max(360),
        )
        .default(0)
        .exactOptional(),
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
  .input(
    z.object({
      id: TrelloIDSchema,
      idSticker: TrelloIDSchema,
      fields: z.string().default('all').exactOptional(),
    }),
  )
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
    z.object({
      id: TrelloIDSchema,
      idSticker: TrelloIDSchema,
      top: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32().min(-60).max(100),
      ),
      left: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32().min(-60).max(100),
      ),
      zIndex: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      rotate: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32().min(0).max(360),
        )
        .default(0)
        .exactOptional(),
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
  .input(z.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCardsIdActionsIdActionComments = os
  .route({
    method: 'PUT',
    path: '/cards/{id}/actions/{idAction}/comments',
    summary: 'Update Comment Action on a Card',
    description: 'Update an existing comment',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, idAction: TrelloIDSchema, text: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardsIdActionsIdActionComments = os
  .route({
    method: 'DELETE',
    path: '/cards/{id}/actions/{idAction}/comments',
    summary: 'Delete a comment on a Card',
    description: 'Delete a comment',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, idAction: TrelloIDSchema }))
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
  .input(z.object({ idCard: TrelloIDSchema, idCustomField: TrelloIDSchema }))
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
    z.object({
      customFieldItems: z
        .array(
          z.object({
            idCustomField: z
              .any()
              .meta({
                description: 'The ID of the Custom Field',
                examples: ['5abbe4b7ddc1b351ef961414'],
              })
              .exactOptional(),
            value: z
              .object({
                text: z.string().exactOptional(),
                checked: z.boolean().exactOptional(),
                date: z.iso
                  .datetime({ offset: true })
                  .meta({ examples: ['2018-03-13T16:00:00.000Z'] })
                  .exactOptional(),
                number: z
                  .string()
                  .meta({ examples: ['2154'] })
                  .exactOptional(),
              })
              .meta({
                description:
                  "An object containing the key and value to set for the card's Custom Field value. The key used to set the value should match the type of Custom Field defined. This is optional if Custom Field is list type.",
              })
              .exactOptional(),
            idValue: z
              .any()
              .meta({
                description:
                  'The ID of the option for the list type Custom Field. This is optional if Custom Field is not list type.',
                examples: ['5abbe4b7ddc1b351ef961414'],
              })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'An array of objects containing the custom field ID, key and value, and ID of list type option.',
        })
        .exactOptional(),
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
  .input(z.object({ id: TrelloIDSchema }))
  .output(z.array(CustomFieldItemsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsIdActionsComments = os
  .route({
    method: 'POST',
    path: '/cards/{id}/actions/comments',
    summary: 'Add a new comment to a Card',
    description: 'Add a new comment to a card',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, text: z.string() }))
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
  .input(z.object({ id: TrelloIDSchema, value: TrelloIDSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsIdIdMembers = os
  .route({
    method: 'POST',
    path: '/cards/{id}/idMembers',
    summary: 'Add a Member to a Card',
    description: 'Add a member to a card',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, value: TrelloIDSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsIdLabels = os
  .route({
    method: 'POST',
    path: '/cards/{id}/labels',
    summary: 'Create a new Label on a Card',
    description: 'Create a new label for the board and add it to the given card.',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, color: z.string(), name: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsIdMarkAssociatedNotificationsRead = os
  .route({
    method: 'POST',
    path: '/cards/{id}/markAssociatedNotificationsRead',
    summary: "Mark a Card's Notifications as read",
    description: 'Mark notifications about this card as read',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardsIdIdLabelsIdLabel = os
  .route({
    method: 'DELETE',
    path: '/cards/{id}/idLabels/{idLabel}',
    summary: 'Remove a Label from a Card',
    description: 'Remove a label from a card',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, idLabel: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardsIdIdMembersIdMember = os
  .route({
    method: 'DELETE',
    path: '/cards/{id}/idMembers/{idMember}',
    summary: 'Remove a Member from a Card',
    description: 'Remove a member from a card',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardsIdMembersVotedIdMember = os
  .route({
    method: 'DELETE',
    path: '/cards/{id}/membersVoted/{idMember}',
    summary: "Remove a Member's Vote on a Card",
    description: "Remove a member's vote from a card",
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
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
    z.object({
      idCard: TrelloIDSchema,
      idCheckItem: TrelloIDSchema,
      idChecklist: TrelloIDSchema,
      pos: PosStringOrNumberSchema.exactOptional(),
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
  .input(z.object({ id: TrelloIDSchema, idChecklist: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
