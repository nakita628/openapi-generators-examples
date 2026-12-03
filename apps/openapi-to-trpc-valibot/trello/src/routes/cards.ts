import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const cardsRouter = t.router({
  postCards: t.procedure
    .input(
      v.object({
        name: v.optional(v.string()),
        desc: v.optional(v.string()),
        pos: v.optional(
          v.union([
            v.picklist(['top', 'bottom']),
            v.pipe(
              v.number(),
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
        dueComplete: v.optional(v.boolean()),
        idList: TrelloIDSchema,
        idMembers: v.optional(v.array(v.union([TrelloIDSchema]))),
        idLabels: v.optional(v.array(v.union([TrelloIDSchema]))),
        urlSource: v.optional(v.pipe(v.string(), v.url())),
        fileSource: v.optional(v.file()),
        mimeType: v.optional(v.string()),
        idCardSource: v.optional(TrelloIDSchema),
        keepFromSource: v.optional(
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
        address: v.optional(v.string()),
        locationName: v.optional(v.string()),
        coordinates: v.optional(v.string()),
        cardRole: v.optional(v.nullable(v.picklist(['separator', 'board', 'mirror', 'link']))),
      }),
    )
    .output(CardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsId: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        fields: v.optional(v.string()),
        actions: v.optional(v.string()),
        attachments: v.optional(v.union([v.literal('cover'), v.boolean()]), false),
        attachment_fields: v.optional(v.string(), 'all'),
        members: v.optional(v.boolean(), false),
        member_fields: v.optional(v.string()),
        membersVoted: v.optional(v.boolean(), false),
        memberVoted_fields: v.optional(v.string()),
        checkItemStates: v.optional(v.boolean(), false),
        checklists: v.optional(v.string(), 'none'),
        checklist_fields: v.optional(v.string(), 'all'),
        board: v.optional(v.boolean(), false),
        board_fields: v.optional(v.string()),
        list: v.optional(v.boolean(), false),
        pluginData: v.optional(v.boolean(), false),
        stickers: v.optional(v.boolean(), false),
        sticker_fields: v.optional(v.string(), 'all'),
        customFieldItems: v.optional(v.boolean(), false),
      }),
    )
    .output(CardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsId: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        name: v.optional(v.string()),
        desc: v.optional(v.string()),
        closed: v.optional(v.boolean()),
        idMembers: v.optional(TrelloIDSchema),
        idAttachmentCover: v.optional(TrelloIDSchema),
        idList: v.optional(TrelloIDSchema),
        idLabels: v.optional(TrelloIDSchema),
        idBoard: v.optional(TrelloIDSchema),
        pos: v.optional(
          v.union([
            v.picklist(['top', 'bottom']),
            v.pipe(
              v.number(),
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
        dueComplete: v.optional(v.boolean()),
        subscribed: v.optional(v.boolean()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsId: t.procedure.input(v.object({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCardsIdField: t.procedure
    .input(v.object({ id: TrelloIDSchema, field: CardFieldsSchema }))
    .output(CardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdActions: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        filter: v.optional(v.string(), 'commentCard, updateCard:idList'),
        page: v.optional(v.pipe(v.number(), v.maxValue(19)), 0),
      }),
    )
    .output(v.array(ActionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdAttachments: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        fields: v.optional(v.string(), 'all'),
        filter: v.optional(v.string(), 'false'),
      }),
    )
    .output(v.array(v.union([AttachmentSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdAttachments: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        name: v.optional(v.string()),
        file: v.optional(v.file()),
        mimeType: v.optional(v.string()),
        url: v.optional(v.string()),
        setCover: v.optional(v.boolean(), false),
      }),
    )
    .output(v.array(v.union([AttachmentSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdAttachmentsIdAttachment: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        idAttachment: TrelloIDSchema,
        fields: v.optional(v.array(v.union([AttachmentFieldsSchema])), ['all']),
      }),
    )
    .output(v.array(v.union([AttachmentSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdAttachmentsIdAttachment: t.procedure
    .input(v.object({ id: TrelloIDSchema, idAttachment: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdBoard: t.procedure
    .input(v.object({ id: TrelloIDSchema, fields: v.optional(v.string(), 'all') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCheckItemStates: t.procedure
    .input(v.object({ id: TrelloIDSchema, fields: v.optional(v.string(), 'all') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdChecklists: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        checkItems: v.optional(v.picklist(['all', 'none']), 'all'),
        checkItem_fields: v.optional(
          v.picklist([
            'name',
            'nameData',
            'pos',
            'state',
            'type',
            'due',
            'dueReminder',
            'idMember',
          ]),
        ),
        filter: v.optional(v.picklist(['all', 'none']), 'all'),
        fields: v.optional(v.picklist(['all', 'name', 'nameData', 'pos', 'state', 'type']), 'all'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdChecklists: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        name: v.optional(v.string()),
        idChecklistSource: v.optional(TrelloIDSchema),
        pos: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCheckItemIdCheckItem: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        idCheckItem: TrelloIDSchema,
        fields: v.optional(v.string(), 'name,nameData,pos,state,due,dueReminder,idMember'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCheckItemIdCheckItem: t.procedure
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
        dueReminder: v.optional(v.nullable(v.number())),
        idMember: v.optional(TrelloIDSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCheckItemIdCheckItem: t.procedure
    .input(v.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdList: t.procedure
    .input(v.object({ id: TrelloIDSchema, fields: v.optional(v.string(), 'all') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdMembers: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        fields: v.optional(v.string(), 'avatarHash,fullName,initials,username'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdMembersVoted: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        fields: v.optional(v.string(), 'avatarHash,fullName,initials,username'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdMembersVoted: t.procedure
    .input(v.object({ id: TrelloIDSchema, value: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdPluginData: t.procedure.input(v.object({ id: TrelloIDSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCardsIdStickers: t.procedure
    .input(v.object({ id: TrelloIDSchema, fields: v.optional(v.string(), 'all') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdStickers: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        image: v.string(),
        top: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(-60),
          v.maxValue(100),
        ),
        left: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(-60),
          v.maxValue(100),
        ),
        zIndex: v.pipe(v.number(), v.integer()),
        rotate: v.optional(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(0),
            v.maxValue(360),
          ),
          0,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdStickersIdSticker: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        idSticker: TrelloIDSchema,
        fields: v.optional(v.string(), 'all'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdStickersIdSticker: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        idSticker: TrelloIDSchema,
        top: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(-60),
          v.maxValue(100),
        ),
        left: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(-60),
          v.maxValue(100),
        ),
        zIndex: v.pipe(v.number(), v.integer()),
        rotate: v.optional(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(0),
            v.maxValue(360),
          ),
          0,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdStickersIdSticker: t.procedure
    .input(v.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdActionsIdActionComments: t.procedure
    .input(v.object({ id: TrelloIDSchema, idAction: TrelloIDSchema, text: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdActionsIdActionComments: t.procedure
    .input(v.object({ id: TrelloIDSchema, idAction: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardCustomFieldIdCustomFieldItem: t.procedure
    .input(
      v.object({
        idCard: TrelloIDSchema,
        idCustomField: TrelloIDSchema,
        body: v.union([
          v.partial(
            v.object({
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
                  "An object containing the key and value to set for the card's Custom Field value. The key used to set the value should match the type of Custom Field defined.",
                ),
              ),
            }),
          ),
          v.partial(
            v.object({
              idValue: v.pipe(
                TrelloIDSchema,
                v.description('The ID of the option for the list type Custom Field'),
              ),
            }),
          ),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardCustomFields: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCustomFieldItems: t.procedure
    .input(v.object({ id: TrelloIDSchema }))
    .output(v.array(CustomFieldItemsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdActionsComments: t.procedure
    .input(v.object({ id: TrelloIDSchema, text: v.string() }))
    .output(ActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdIdLabels: t.procedure
    .input(v.object({ id: TrelloIDSchema, value: v.optional(TrelloIDSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdIdMembers: t.procedure
    .input(v.object({ id: TrelloIDSchema, value: v.optional(TrelloIDSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdLabels: t.procedure
    .input(v.object({ id: TrelloIDSchema, color: v.string(), name: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdMarkAssociatedNotificationsRead: t.procedure
    .input(v.object({ id: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdIdLabelsIdLabel: t.procedure
    .input(v.object({ id: TrelloIDSchema, idLabel: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdIdMembersIdMember: t.procedure
    .input(v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdMembersVotedIdMember: t.procedure
    .input(v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardChecklistIdChecklistCheckItemIdCheckItem: t.procedure
    .input(
      v.object({
        idCard: TrelloIDSchema,
        idCheckItem: TrelloIDSchema,
        pos: v.optional(PosStringOrNumberSchema),
        idChecklist: TrelloIDSchema,
      }),
    )
    .output(CheckItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdChecklistsIdChecklist: t.procedure
    .input(v.object({ id: TrelloIDSchema, idChecklist: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
