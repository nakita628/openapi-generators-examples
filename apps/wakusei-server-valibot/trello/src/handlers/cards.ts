import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      name: v.optional(v.string()),
      desc: v.optional(v.string()),
      pos: v.optional(
        v.union([
          v.picklist(['top', 'bottom']),
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 3.4028234663852886e38 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(0),
          ),
        ]),
      ),
      due: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      start: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      dueComplete: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      idList: TrelloIDSchema,
      idMembers: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.union([TrelloIDSchema])),
        ),
      ),
      idLabels: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.union([TrelloIDSchema])),
        ),
      ),
      urlSource: v.optional(v.pipe(v.string(), v.url())),
      fileSource: v.optional(v.file()),
      mimeType: v.optional(v.string()),
      idCardSource: v.optional(TrelloIDSchema),
      keepFromSource: v.optional(
        v.optional(
          v.picklist([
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
          ]),
          'all',
        ),
      ),
      address: v.optional(v.string()),
      locationName: v.optional(v.string()),
      coordinates: v.optional(v.string()),
      cardRole: v.optional(v.nullable(v.picklist(['separator', 'board', 'mirror', 'link']))),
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
    v.object({
      id: TrelloIDSchema,
      fields: v.optional(v.string()),
      actions: v.optional(v.string()),
      attachments: v.optional(
        v.optional(
          v.union([
            v.literal('cover'),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ]),
          'false',
        ),
      ),
      attachment_fields: v.optional(v.optional(v.string(), 'all')),
      members: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      member_fields: v.optional(v.string()),
      membersVoted: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      memberVoted_fields: v.optional(v.string()),
      checkItemStates: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      checklists: v.optional(v.optional(v.string(), 'none')),
      checklist_fields: v.optional(v.optional(v.string(), 'all')),
      board: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      board_fields: v.optional(v.string()),
      list: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      pluginData: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      stickers: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      sticker_fields: v.optional(v.optional(v.string(), 'all')),
      customFieldItems: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
    v.object({
      id: TrelloIDSchema,
      name: v.optional(v.string()),
      desc: v.optional(v.string()),
      closed: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      idMembers: v.optional(TrelloIDSchema),
      idAttachmentCover: v.optional(TrelloIDSchema),
      idList: v.optional(TrelloIDSchema),
      idLabels: v.optional(TrelloIDSchema),
      idBoard: v.optional(TrelloIDSchema),
      pos: v.optional(
        v.union([
          v.picklist(['top', 'bottom']),
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ]),
      ),
      due: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      start: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      dueComplete: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      subscribed: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      address: v.optional(v.string()),
      locationName: v.optional(v.string()),
      coordinates: v.optional(v.string()),
      cover: v.optional(
        v.partial(
          v.object({
            value: v.pipe(
              v.partial(
                v.object({
                  color: v.pipe(
                    v.picklist([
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
                    ]),
                    v.description(
                      'One of: `pink, yellow, lime, blue, black, orange, red, purple, sky, green`',
                    ),
                    v.metadata({ examples: ['pink'] }),
                  ),
                  brightness: v.pipe(
                    v.picklist(['dark', 'light']),
                    v.description(
                      'Determines whether the text on the cover should be dark or light. Setting it to `light` will make the text on the card cover dark. And vice versa, setting it to dark will make the text on the card cover light',
                    ),
                  ),
                  url: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description(
                      'Used if making an image the cover. Only Unsplash URLs (https://images.unsplash.com/) work.',
                    ),
                  ),
                }),
              ),
              v.description(
                "An object containing information regarding the card's cover \n `brightness` can be sent alongside any of the other parameters, but all of the other parameters are mutually exclusive; you can not have the cover be a color and an `idAttachment` at the same time.",
              ),
            ),
          }),
        ),
      ),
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
  .input(v.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdField = os
  .route({
    method: 'GET',
    path: '/cards/{id}/{field}',
    summary: 'Get a field on a Card',
    description: 'Get a specific property of a card',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, field: CardFieldsSchema }))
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
    v.object({
      id: TrelloIDSchema,
      filter: v.optional(v.optional(v.string(), 'commentCard, updateCard:idList')),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', maximum: 19 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.maxValue(19),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(v.array(ActionSchema))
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
    v.object({
      id: TrelloIDSchema,
      fields: v.optional(v.optional(v.string(), 'all')),
      filter: v.optional(v.optional(v.string(), 'false')),
    }),
  )
  .output(v.array(v.union([AttachmentSchema])))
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
    v.object({
      id: TrelloIDSchema,
      name: v.optional(v.string()),
      file: v.optional(v.file()),
      mimeType: v.optional(v.string()),
      url: v.optional(v.string()),
      setCover: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.array(v.union([AttachmentSchema])))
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
    v.object({
      id: TrelloIDSchema,
      idAttachment: TrelloIDSchema,
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.union([AttachmentFieldsSchema])),
            ),
            ['all'],
          ),
        ),
      ),
    }),
  )
  .output(v.array(v.union([AttachmentSchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardsIdAttachmentsIdAttachment = os
  .route({
    method: 'DELETE',
    path: '/cards/{id}/attachments/{idAttachment}',
    summary: 'Delete an Attachment on a Card',
    description: 'Delete an Attachment',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, idAttachment: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdBoard = os
  .route({
    method: 'GET',
    path: '/cards/{id}/board',
    summary: 'Get the Board the Card is on',
    description: 'Get the board a card is on',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, fields: v.optional(v.optional(v.string(), 'all')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdCheckItemStates = os
  .route({
    method: 'GET',
    path: '/cards/{id}/checkItemStates',
    summary: 'Get checkItems on a Card',
    description: 'Get the completed checklist items on a card',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, fields: v.optional(v.optional(v.string(), 'all')) }))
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
    v.object({
      id: TrelloIDSchema,
      checkItems: v.optional(v.optional(v.picklist(['all', 'none']), 'all')),
      checkItem_fields: v.optional(
        v.picklist(['name', 'nameData', 'pos', 'state', 'type', 'due', 'dueReminder', 'idMember']),
      ),
      filter: v.optional(v.optional(v.picklist(['all', 'none']), 'all')),
      fields: v.optional(
        v.optional(v.picklist(['all', 'name', 'nameData', 'pos', 'state', 'type']), 'all'),
      ),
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
    v.object({
      id: TrelloIDSchema,
      name: v.optional(v.string()),
      idChecklistSource: v.optional(TrelloIDSchema),
      pos: v.optional(v.string()),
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
    v.object({
      id: TrelloIDSchema,
      idCheckItem: TrelloIDSchema,
      fields: v.optional(
        v.optional(v.string(), 'name,nameData,pos,state,due,dueReminder,idMember'),
      ),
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
    v.object({
      id: TrelloIDSchema,
      idCheckItem: TrelloIDSchema,
      name: v.optional(v.string()),
      state: v.optional(v.picklist(['complete', 'incomplete'])),
      idChecklist: v.optional(TrelloIDSchema),
      pos: v.optional(PosStringOrNumberSchema),
      due: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      dueReminder: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
          ),
        ),
      ),
      idMember: v.optional(TrelloIDSchema),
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
  .input(v.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdList = os
  .route({
    method: 'GET',
    path: '/cards/{id}/list',
    summary: 'Get the List of a Card',
    description: 'Get the list a card is in',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, fields: v.optional(v.optional(v.string(), 'all')) }))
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
    v.object({
      id: TrelloIDSchema,
      fields: v.optional(v.optional(v.string(), 'avatarHash,fullName,initials,username')),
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
    v.object({
      id: TrelloIDSchema,
      fields: v.optional(v.optional(v.string(), 'avatarHash,fullName,initials,username')),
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
  .input(v.object({ id: TrelloIDSchema, value: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdPluginData = os
  .route({
    method: 'GET',
    path: '/cards/{id}/pluginData',
    summary: 'Get pluginData on a Card',
    description: 'Get any shared pluginData on a card.',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdStickers = os
  .route({
    method: 'GET',
    path: '/cards/{id}/stickers',
    summary: 'Get Stickers on a Card',
    description: 'Get the stickers on a card',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, fields: v.optional(v.optional(v.string(), 'all')) }))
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
    v.object({
      id: TrelloIDSchema,
      image: v.string(),
      top: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', minimum: -60, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(-60),
        v.maxValue(100),
      ),
      left: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', minimum: -60, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(-60),
        v.maxValue(100),
      ),
      zIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      rotate: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
              v.minValue(0),
              v.maxValue(360),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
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
  .input(
    v.object({
      id: TrelloIDSchema,
      idSticker: TrelloIDSchema,
      fields: v.optional(v.optional(v.string(), 'all')),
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
    v.object({
      id: TrelloIDSchema,
      idSticker: TrelloIDSchema,
      top: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', minimum: -60, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(-60),
        v.maxValue(100),
      ),
      left: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', minimum: -60, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(-60),
        v.maxValue(100),
      ),
      zIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      rotate: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
              v.minValue(0),
              v.maxValue(360),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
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
  .input(v.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCardsIdActionsIdActionComments = os
  .route({
    method: 'PUT',
    path: '/cards/{id}/actions/{idAction}/comments',
    summary: 'Update Comment Action on a Card',
    description: 'Update an existing comment',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, idAction: TrelloIDSchema, text: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardsIdActionsIdActionComments = os
  .route({
    method: 'DELETE',
    path: '/cards/{id}/actions/{idAction}/comments',
    summary: 'Delete a comment on a Card',
    description: 'Delete a comment',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, idAction: TrelloIDSchema }))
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
  .input(v.object({ idCard: TrelloIDSchema, idCustomField: TrelloIDSchema }))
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
    v.partial(
      v.object({
        customFieldItems: v.pipe(
          v.array(
            v.partial(
              v.object({
                idCustomField: v.pipe(
                  v.any(),
                  v.description('The ID of the Custom Field'),
                  v.metadata({ examples: ['5abbe4b7ddc1b351ef961414'] }),
                ),
                value: v.pipe(
                  v.partial(
                    v.object({
                      text: v.string(),
                      checked: v.boolean(),
                      date: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.metadata({ examples: ['2018-03-13T16:00:00.000Z'] }),
                      ),
                      number: v.pipe(v.string(), v.metadata({ examples: ['2154'] })),
                    }),
                  ),
                  v.description(
                    "An object containing the key and value to set for the card's Custom Field value. The key used to set the value should match the type of Custom Field defined. This is optional if Custom Field is list type.",
                  ),
                ),
                idValue: v.pipe(
                  v.any(),
                  v.description(
                    'The ID of the option for the list type Custom Field. This is optional if Custom Field is not list type.',
                  ),
                  v.metadata({ examples: ['5abbe4b7ddc1b351ef961414'] }),
                ),
              }),
            ),
          ),
          v.description(
            'An array of objects containing the custom field ID, key and value, and ID of list type option.',
          ),
        ),
      }),
    ),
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
  .input(v.object({ id: TrelloIDSchema }))
  .output(v.array(CustomFieldItemsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsIdActionsComments = os
  .route({
    method: 'POST',
    path: '/cards/{id}/actions/comments',
    summary: 'Add a new comment to a Card',
    description: 'Add a new comment to a card',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, text: v.string() }))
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
  .input(v.object({ id: TrelloIDSchema, value: v.optional(TrelloIDSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsIdIdMembers = os
  .route({
    method: 'POST',
    path: '/cards/{id}/idMembers',
    summary: 'Add a Member to a Card',
    description: 'Add a member to a card',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, value: v.optional(TrelloIDSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsIdLabels = os
  .route({
    method: 'POST',
    path: '/cards/{id}/labels',
    summary: 'Create a new Label on a Card',
    description: 'Create a new label for the board and add it to the given card.',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, color: v.string(), name: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsIdMarkAssociatedNotificationsRead = os
  .route({
    method: 'POST',
    path: '/cards/{id}/markAssociatedNotificationsRead',
    summary: "Mark a Card's Notifications as read",
    description: 'Mark notifications about this card as read',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardsIdIdLabelsIdLabel = os
  .route({
    method: 'DELETE',
    path: '/cards/{id}/idLabels/{idLabel}',
    summary: 'Remove a Label from a Card',
    description: 'Remove a label from a card',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, idLabel: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardsIdIdMembersIdMember = os
  .route({
    method: 'DELETE',
    path: '/cards/{id}/idMembers/{idMember}',
    summary: 'Remove a Member from a Card',
    description: 'Remove a member from a card',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardsIdMembersVotedIdMember = os
  .route({
    method: 'DELETE',
    path: '/cards/{id}/membersVoted/{idMember}',
    summary: "Remove a Member's Vote on a Card",
    description: "Remove a member's vote from a card",
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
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
    v.object({
      idCard: TrelloIDSchema,
      idCheckItem: TrelloIDSchema,
      idChecklist: TrelloIDSchema,
      pos: v.optional(PosStringOrNumberSchema),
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
  .input(v.object({ id: TrelloIDSchema, idChecklist: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
