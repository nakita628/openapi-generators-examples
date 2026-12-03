import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          desc: Schema.optionalKey(Schema.String),
          pos: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['top', 'bottom']),
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isGreaterThanOrEqualTo(0),
              ),
            ]),
          ),
          due: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          start: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          dueComplete: Schema.optionalKey(Schema.Boolean),
          idList: TrelloIDSchema,
          idMembers: Schema.optionalKey(Schema.Array(Schema.Union([TrelloIDSchema]))),
          idLabels: Schema.optionalKey(Schema.Array(Schema.Union([TrelloIDSchema]))),
          urlSource: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          fileSource: Schema.optionalKey(Schema.instanceOf(File)),
          mimeType: Schema.optionalKey(Schema.String),
          idCardSource: Schema.optionalKey(TrelloIDSchema),
          keepFromSource: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          address: Schema.optionalKey(Schema.String),
          locationName: Schema.optionalKey(Schema.String),
          coordinates: Schema.optionalKey(Schema.String),
          cardRole: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['separator', 'board', 'mirror', 'link'])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CardSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          fields: Schema.optionalKey(Schema.String),
          actions: Schema.optionalKey(Schema.String),
          attachments: Schema.Union([Schema.Literal('cover'), Schema.Boolean]).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          attachment_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          members: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          member_fields: Schema.optionalKey(Schema.String),
          membersVoted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          memberVoted_fields: Schema.optionalKey(Schema.String),
          checkItemStates: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          checklists: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          checklist_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          board: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          board_fields: Schema.optionalKey(Schema.String),
          list: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          pluginData: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          stickers: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sticker_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          customFieldItems: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          name: Schema.optionalKey(Schema.String),
          desc: Schema.optionalKey(Schema.String),
          closed: Schema.optionalKey(Schema.Boolean),
          idMembers: Schema.optionalKey(TrelloIDSchema),
          idAttachmentCover: Schema.optionalKey(TrelloIDSchema),
          idList: Schema.optionalKey(TrelloIDSchema),
          idLabels: Schema.optionalKey(TrelloIDSchema),
          idBoard: Schema.optionalKey(TrelloIDSchema),
          pos: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['top', 'bottom']),
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ]),
          ),
          due: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          start: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          dueComplete: Schema.optionalKey(Schema.Boolean),
          subscribed: Schema.optionalKey(Schema.Boolean),
          address: Schema.optionalKey(Schema.String),
          locationName: Schema.optionalKey(Schema.String),
          coordinates: Schema.optionalKey(Schema.String),
          cover: Schema.optionalKey(
            Schema.Struct({
              value: Schema.optionalKey(
                Schema.Struct({
                  color: Schema.optionalKey(
                    Schema.Literals([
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
                    ]).annotate({
                      description:
                        'One of: `pink, yellow, lime, blue, black, orange, red, purple, sky, green`',
                      jsonSchemaExamples: ['pink'],
                    }),
                  ),
                  brightness: Schema.optionalKey(
                    Schema.Literals(['dark', 'light']).annotate({
                      description:
                        'Determines whether the text on the cover should be dark or light. Setting it to `light` will make the text on the card cover dark. And vice versa, setting it to dark will make the text on the card cover light',
                    }),
                  ),
                  url: Schema.optionalKey(
                    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate(
                      {
                        description:
                          'Used if making an image the cover. Only Unsplash URLs (https://images.unsplash.com/) work.',
                      },
                    ),
                  ),
                }).annotate({
                  description:
                    "An object containing information regarding the card's cover \n `brightness` can be sent alongside any of the other parameters, but all of the other parameters are mutually exclusive; you can not have the cover be a color and an `idAttachment` at the same time.",
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CardSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdField: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, field: CardFieldsSchema })),
    )
    .output(Schema.toStandardSchemaV1(CardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          filter: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('commentCard, updateCard:idList')),
          ),
          page: Schema.Number.check(Schema.isLessThanOrEqualTo(19)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ActionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          filter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('false'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Union([AttachmentSchema]))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          name: Schema.optionalKey(Schema.String),
          file: Schema.optionalKey(Schema.instanceOf(File)),
          mimeType: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(Schema.String),
          setCover: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Union([AttachmentSchema]))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdAttachmentsIdAttachment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          idAttachment: TrelloIDSchema,
          fields: Schema.Array(Schema.Union([AttachmentFieldsSchema])).pipe(
            Schema.withDecodingDefault(Effect.succeed(['all'])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Union([AttachmentSchema]))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdAttachmentsIdAttachment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, idAttachment: TrelloIDSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdBoard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCheckItemStates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdChecklists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          checkItems: Schema.Literals(['all', 'none']).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          checkItem_fields: Schema.optionalKey(
            Schema.Literals([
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
          filter: Schema.Literals(['all', 'none']).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          fields: Schema.Literals(['all', 'name', 'nameData', 'pos', 'state', 'type']).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdChecklists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          name: Schema.optionalKey(Schema.String),
          idChecklistSource: Schema.optionalKey(TrelloIDSchema),
          pos: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCheckItemIdCheckItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          idCheckItem: TrelloIDSchema,
          fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('name,nameData,pos,state,due,dueReminder,idMember'),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCheckItemIdCheckItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          idCheckItem: TrelloIDSchema,
          name: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.Literals(['complete', 'incomplete'])),
          idChecklist: Schema.optionalKey(TrelloIDSchema),
          pos: Schema.optionalKey(PosStringOrNumberSchema),
          due: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          dueReminder: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          idMember: Schema.optionalKey(TrelloIDSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCheckItemIdCheckItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('avatarHash,fullName,initials,username')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdMembersVoted: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('avatarHash,fullName,initials,username')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdMembersVoted: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, value: TrelloIDSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdPluginData: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdStickers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdStickers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          image: Schema.String,
          top: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            Schema.isGreaterThanOrEqualTo(-60),
            Schema.isLessThanOrEqualTo(100),
          ),
          left: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            Schema.isGreaterThanOrEqualTo(-60),
            Schema.isLessThanOrEqualTo(100),
          ),
          zIndex: Schema.Number.check(Schema.isInt()),
          rotate: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(360),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdStickersIdSticker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          idSticker: TrelloIDSchema,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdStickersIdSticker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          idSticker: TrelloIDSchema,
          top: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            Schema.isGreaterThanOrEqualTo(-60),
            Schema.isLessThanOrEqualTo(100),
          ),
          left: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            Schema.isGreaterThanOrEqualTo(-60),
            Schema.isLessThanOrEqualTo(100),
          ),
          zIndex: Schema.Number.check(Schema.isInt()),
          rotate: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(360),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdStickersIdSticker: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdActionsIdActionComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, idAction: TrelloIDSchema, text: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdActionsIdActionComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idAction: TrelloIDSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardCustomFieldIdCustomFieldItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: TrelloIDSchema,
          idCustomField: TrelloIDSchema,
          body: Schema.Union([
            Schema.Struct({
              value: Schema.optionalKey(
                Schema.Struct({
                  text: Schema.optionalKey(Schema.String),
                  checked: Schema.optionalKey(Schema.Boolean),
                  date: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ jsonSchemaExamples: ['2018-03-13T16:00:00.000Z'] }),
                  ),
                  number: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['2154'] }),
                  ),
                }).annotate({
                  description:
                    "An object containing the key and value to set for the card's Custom Field value. The key used to set the value should match the type of Custom Field defined.",
                }),
              ),
            }),
            Schema.Struct({
              idValue: Schema.optionalKey(
                TrelloIDSchema.annotate({
                  description: 'The ID of the option for the list type Custom Field',
                }),
              ),
            }),
          ]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardCustomFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customFieldItems: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                idCustomField: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description: 'The ID of the Custom Field',
                    jsonSchemaExamples: ['5abbe4b7ddc1b351ef961414'],
                  }),
                ),
                value: Schema.optionalKey(
                  Schema.Struct({
                    text: Schema.optionalKey(Schema.String),
                    checked: Schema.optionalKey(Schema.Boolean),
                    date: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ jsonSchemaExamples: ['2018-03-13T16:00:00.000Z'] }),
                    ),
                    number: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['2154'] }),
                    ),
                  }).annotate({
                    description:
                      "An object containing the key and value to set for the card's Custom Field value. The key used to set the value should match the type of Custom Field defined. This is optional if Custom Field is list type.",
                  }),
                ),
                idValue: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'The ID of the option for the list type Custom Field. This is optional if Custom Field is not list type.',
                    jsonSchemaExamples: ['5abbe4b7ddc1b351ef961414'],
                  }),
                ),
              }),
            ).annotate({
              description:
                'An array of objects containing the custom field ID, key and value, and ID of list type option.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCustomFieldItems: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CustomFieldItemsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdActionsComments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, text: Schema.String })))
    .output(Schema.toStandardSchemaV1(ActionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdIdLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, value: Schema.optionalKey(TrelloIDSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, value: Schema.optionalKey(TrelloIDSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          color: Schema.String,
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdMarkAssociatedNotificationsRead: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdIdLabelsIdLabel: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idLabel: TrelloIDSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdIdMembersIdMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdMembersVotedIdMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardChecklistIdChecklistCheckItemIdCheckItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: TrelloIDSchema,
          idCheckItem: TrelloIDSchema,
          pos: Schema.optionalKey(PosStringOrNumberSchema),
          idChecklist: TrelloIDSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CheckItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdChecklistsIdChecklist: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idChecklist: TrelloIDSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
