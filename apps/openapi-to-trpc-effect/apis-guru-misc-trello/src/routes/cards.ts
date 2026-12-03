import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const cardsRouter = t.router({
  postCards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          token: Schema.String,
          closed: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
          desc: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          due: Schema.optionalKey(Schema.String.annotate({ description: 'A date, or null' })),
          fileSource: Schema.optionalKey(Schema.String.annotate({ description: 'A file' })),
          idAttachmentCover: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Id of the image attachment of this card to use as its cover, or null for no cover',
            }),
          ),
          idBoard: Schema.optionalKey(
            Schema.String.annotate({ description: 'id of the board the card should be moved to' }),
          ),
          idCardSource: Schema.optionalKey(
            Schema.String.annotate({ description: 'The id of the card to copy into a new card.' }),
          ),
          idLabels: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A comma-separated list of objectIds, 24-character hex strings',
            }),
          ),
          idList: Schema.optionalKey(
            Schema.String.annotate({
              description: 'id of the list that the card should be added to',
            }),
          ),
          idMembers: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A comma-separated list of objectIds, 24-character hex strings',
            }),
          ),
          keepFromSource: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Properties of the card to copy over from the source.',
            }),
          ),
          labels: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the new card.  It isn&#39;t required if the name is being copied from provided by a URL, file or card that is being copied.',
            }),
          ),
          pos: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A position. top , bottom , or a positive number.',
            }),
          ),
          subscribed: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
          urlSource: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A URL starting with http:// or https:// or null',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          actions: Schema.optionalKey(Schema.String),
          actions_entities: Schema.optionalKey(Schema.String),
          actions_display: Schema.optionalKey(Schema.String),
          actions_limit: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('50'))),
          action_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          action_memberCreator_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          attachments: Schema.optionalKey(Schema.String),
          attachment_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          members: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          membersVoted: Schema.optionalKey(Schema.String),
          memberVoted_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          checkItemStates: Schema.optionalKey(Schema.String),
          checkItemState_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          checklists: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          checklist_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          board: Schema.optionalKey(Schema.String),
          board_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('name, desc, descData, closed, idOrganization, pinned, url and prefs'),
            ),
          ),
          list: Schema.optionalKey(Schema.String),
          list_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          stickers: Schema.optionalKey(Schema.String),
          sticker_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed(
                'badges, checkItemStates, closed, dateLastActivity, desc, descData, due, email, idBoard, idChecklists, idLabels, idList, idMembers, idShort, idAttachmentCover, manualCoverAttachment, labels, name, pos, shortUrl and url',
              ),
            ),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          closed: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
          desc: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          due: Schema.optionalKey(Schema.String.annotate({ description: 'A date, or null' })),
          fileSource: Schema.optionalKey(Schema.String.annotate({ description: 'A file' })),
          idAttachmentCover: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Id of the image attachment of this card to use as its cover, or null for no cover',
            }),
          ),
          idBoard: Schema.optionalKey(
            Schema.String.annotate({ description: 'id of the board the card should be moved to' }),
          ),
          idCardSource: Schema.optionalKey(
            Schema.String.annotate({ description: 'The id of the card to copy into a new card.' }),
          ),
          idLabels: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A comma-separated list of objectIds, 24-character hex strings',
            }),
          ),
          idList: Schema.optionalKey(
            Schema.String.annotate({
              description: 'id of the list that the card should be added to',
            }),
          ),
          idMembers: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A comma-separated list of objectIds, 24-character hex strings',
            }),
          ),
          keepFromSource: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Properties of the card to copy over from the source.',
            }),
          ),
          labels: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the new card.  It isn&#39;t required if the name is being copied from provided by a URL, file or card that is being copied.',
            }),
          ),
          pos: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A position. top , bottom , or a positive number.',
            }),
          ),
          subscribed: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
          urlSource: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A URL starting with http:// or https:// or null',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ idCard: Schema.String, key: Schema.String, token: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          entities: Schema.optionalKey(Schema.String),
          display: Schema.optionalKey(Schema.String),
          filter: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('commentCard and updateCard:idList')),
          ),
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          limit: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('50'))),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('list'))),
          since: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          idModels: Schema.optionalKey(Schema.String),
          member: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          memberCreator: Schema.optionalKey(Schema.String),
          memberCreator_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardActionsComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          text: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardActionsIdActionComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          idAction: Schema.String,
          key: Schema.String,
          token: Schema.String,
          text: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardActionsIdActionComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          idAction: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          filter: Schema.optionalKey(Schema.String),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          file: Schema.optionalKey(Schema.String.annotate({ description: 'A file' })),
          mimeType: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 256' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 256' }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A URL starting with http:// or https:// or null',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardAttachmentsIdAttachment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          idAttachment: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardAttachmentsIdAttachment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          idAttachment: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardBoard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardBoardField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          field: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardCheckItemStates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardChecklistIdChecklistCurrentCheckItemIdCheckItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          idChecklistCurrent: Schema.String,
          idCheckItem: Schema.String,
          key: Schema.String,
          token: Schema.String,
          idChecklist: Schema.optionalKey(
            Schema.String.annotate({ description: 'An id, or null' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
          ),
          pos: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A position. top , bottom , or a positive number.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: complete, false, incomplete or true' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardChecklistIdChecklistCheckItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          idChecklist: Schema.String,
          key: Schema.String,
          token: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
          ),
          pos: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A position. top , bottom , or a positive number.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardChecklistIdChecklistCheckItemIdCheckItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          idChecklist: Schema.String,
          idCheckItem: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardChecklistIdChecklistCheckItemIdCheckItemConvertToCard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          idChecklist: Schema.String,
          idCheckItem: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          idChecklist: Schema.String,
          idCheckItem: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemPos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          idChecklist: Schema.String,
          idCheckItem: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A position. top , bottom , or a positive number.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemState: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          idChecklist: Schema.String,
          idCheckItem: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: complete, false, incomplete or true' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardChecklists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          cards: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          card_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          checkItems: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          checkItem_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('name, nameData, pos and state')),
          ),
          filter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardChecklists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          idChecklistSource: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The id of the source checklist to copy into a new checklist.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The id of the checklist to add to the card, or null to create a new one.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardChecklistsIdChecklist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          idChecklist: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardClosed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardDesc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardDue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(Schema.String.annotate({ description: 'A date, or null' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardIdAttachmentCover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Id of the image attachment of this card to use as its cover, or null for no cover',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardIdBoard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          idList: Schema.optionalKey(
            Schema.String.annotate({
              description: 'id of the list that the card should be moved to on the new board',
            }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'id of the board the card should be moved to' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardIdLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'The id of the label to add' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardIdLabelsIdLabel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          idLabel: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardIdList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'id of the list the card should be moved to' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'The id of the member to add to the card' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'The id of the member to add to the card' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardIdMembersIdMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          idMember: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          color: Schema.optionalKey(
            Schema.String.annotate({ description: 'A valid label color or null' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          color: Schema.optionalKey(
            Schema.String.annotate({ description: 'A valid label color or null' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardLabelsColor: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          color: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardListField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          field: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardMarkAssociatedNotificationsRead: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ idCard: Schema.String, key: Schema.String, token: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardMembersVoted: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardMembersVoted: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The id of the member to vote &#39;yes&#39; on the card',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardMembersVotedIdMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          idMember: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardPos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A position. top , bottom , or a positive number.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardStickers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardStickers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          image: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          left: Schema.optionalKey(Schema.String.annotate({ description: 'undefined' })),
          rotate: Schema.optionalKey(Schema.String.annotate({ description: 'undefined' })),
          top: Schema.optionalKey(Schema.String.annotate({ description: 'undefined' })),
          zIndex: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Valid Z values for stickers, must be an integer',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardStickersIdSticker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          idSticker: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardStickersIdSticker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          idSticker: Schema.String,
          key: Schema.String,
          token: Schema.String,
          image: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          left: Schema.optionalKey(Schema.String.annotate({ description: 'undefined' })),
          rotate: Schema.optionalKey(Schema.String.annotate({ description: 'undefined' })),
          top: Schema.optionalKey(Schema.String.annotate({ description: 'undefined' })),
          zIndex: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Valid Z values for stickers, must be an integer',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardStickersIdSticker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          idSticker: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardSubscribed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          field: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
