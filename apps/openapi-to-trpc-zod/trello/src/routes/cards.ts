import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const cardsRouter = t.router({
  postCards: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        desc: z.string().exactOptional(),
        pos: z.xor([z.enum(['top', 'bottom']), z.float32().min(0)]).exactOptional(),
        due: z.iso.date().exactOptional(),
        start: z.iso.date().nullable().exactOptional(),
        dueComplete: z.boolean().exactOptional(),
        idList: TrelloIDSchema,
        idMembers: z.array(z.xor([TrelloIDSchema])).exactOptional(),
        idLabels: z.array(z.xor([TrelloIDSchema])).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsId: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        fields: z.string().exactOptional(),
        actions: z.string().exactOptional(),
        attachments: z
          .xor([z.literal('cover'), z.boolean()])
          .default(false)
          .exactOptional(),
        attachment_fields: z.string().default('all').exactOptional(),
        members: z.boolean().default(false).exactOptional(),
        member_fields: z.string().exactOptional(),
        membersVoted: z.boolean().default(false).exactOptional(),
        memberVoted_fields: z.string().exactOptional(),
        checkItemStates: z.boolean().default(false).exactOptional(),
        checklists: z.string().default('none').exactOptional(),
        checklist_fields: z.string().default('all').exactOptional(),
        board: z.boolean().default(false).exactOptional(),
        board_fields: z.string().exactOptional(),
        list: z.boolean().default(false).exactOptional(),
        pluginData: z.boolean().default(false).exactOptional(),
        stickers: z.boolean().default(false).exactOptional(),
        sticker_fields: z.string().default('all').exactOptional(),
        customFieldItems: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(CardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsId: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        name: z.string().exactOptional(),
        desc: z.string().exactOptional(),
        closed: z.boolean().exactOptional(),
        idMembers: TrelloIDSchema.exactOptional(),
        idAttachmentCover: TrelloIDSchema.exactOptional(),
        idList: TrelloIDSchema.exactOptional(),
        idLabels: TrelloIDSchema.exactOptional(),
        idBoard: TrelloIDSchema.exactOptional(),
        pos: z.xor([z.enum(['top', 'bottom']), z.float32()]).exactOptional(),
        due: z.iso.date().nullable().exactOptional(),
        start: z.iso.date().nullable().exactOptional(),
        dueComplete: z.boolean().exactOptional(),
        subscribed: z.boolean().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsId: t.procedure.input(z.object({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCardsIdField: t.procedure
    .input(z.object({ id: TrelloIDSchema, field: CardFieldsSchema }))
    .output(CardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdActions: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        filter: z.string().default('commentCard, updateCard:idList').exactOptional(),
        page: z.number().max(19).default(0).exactOptional(),
      }),
    )
    .output(z.array(ActionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdAttachments: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        fields: z.string().default('all').exactOptional(),
        filter: z.string().default('false').exactOptional(),
      }),
    )
    .output(z.array(z.xor([AttachmentSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdAttachments: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        name: z.string().exactOptional(),
        file: z.file().exactOptional(),
        mimeType: z.string().exactOptional(),
        url: z.string().exactOptional(),
        setCover: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(z.xor([AttachmentSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdAttachmentsIdAttachment: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        idAttachment: TrelloIDSchema,
        fields: z
          .array(z.union([AttachmentFieldsSchema]))
          .default(['all'])
          .exactOptional(),
      }),
    )
    .output(z.array(z.xor([AttachmentSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdAttachmentsIdAttachment: t.procedure
    .input(z.object({ id: TrelloIDSchema, idAttachment: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdBoard: t.procedure
    .input(z.object({ id: TrelloIDSchema, fields: z.string().default('all').exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCheckItemStates: t.procedure
    .input(z.object({ id: TrelloIDSchema, fields: z.string().default('all').exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdChecklists: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdChecklists: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        name: z.string().exactOptional(),
        idChecklistSource: TrelloIDSchema.exactOptional(),
        pos: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCheckItemIdCheckItem: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCheckItemIdCheckItem: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        idCheckItem: TrelloIDSchema,
        name: z.string().exactOptional(),
        state: z.enum(['complete', 'incomplete']).exactOptional(),
        idChecklist: TrelloIDSchema.exactOptional(),
        pos: PosStringOrNumberSchema.exactOptional(),
        due: z.iso.date().exactOptional(),
        dueReminder: z.number().nullable().exactOptional(),
        idMember: TrelloIDSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCheckItemIdCheckItem: t.procedure
    .input(z.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdList: t.procedure
    .input(z.object({ id: TrelloIDSchema, fields: z.string().default('all').exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdMembers: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        fields: z.string().default('avatarHash,fullName,initials,username').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdMembersVoted: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        fields: z.string().default('avatarHash,fullName,initials,username').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdMembersVoted: t.procedure
    .input(z.object({ id: TrelloIDSchema, value: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdPluginData: t.procedure.input(z.object({ id: TrelloIDSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCardsIdStickers: t.procedure
    .input(z.object({ id: TrelloIDSchema, fields: z.string().default('all').exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdStickers: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        image: z.string(),
        top: z.float32().min(-60).max(100),
        left: z.float32().min(-60).max(100),
        zIndex: z.int(),
        rotate: z.float32().min(0).max(360).default(0).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdStickersIdSticker: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        idSticker: TrelloIDSchema,
        fields: z.string().default('all').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdStickersIdSticker: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        idSticker: TrelloIDSchema,
        top: z.float32().min(-60).max(100),
        left: z.float32().min(-60).max(100),
        zIndex: z.int(),
        rotate: z.float32().min(0).max(360).default(0).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdStickersIdSticker: t.procedure
    .input(z.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdActionsIdActionComments: t.procedure
    .input(z.object({ id: TrelloIDSchema, idAction: TrelloIDSchema, text: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdActionsIdActionComments: t.procedure
    .input(z.object({ id: TrelloIDSchema, idAction: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardCustomFieldIdCustomFieldItem: t.procedure
    .input(
      z.object({
        idCard: TrelloIDSchema,
        idCustomField: TrelloIDSchema,
        body: z.xor([
          z.object({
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
                  "An object containing the key and value to set for the card's Custom Field value. The key used to set the value should match the type of Custom Field defined.",
              })
              .exactOptional(),
          }),
          z.object({
            idValue: TrelloIDSchema.meta({
              description: 'The ID of the option for the list type Custom Field',
            }).exactOptional(),
          }),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardCustomFields: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCustomFieldItems: t.procedure
    .input(z.object({ id: TrelloIDSchema }))
    .output(z.array(CustomFieldItemsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdActionsComments: t.procedure
    .input(z.object({ id: TrelloIDSchema, text: z.string() }))
    .output(ActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdIdLabels: t.procedure
    .input(z.object({ id: TrelloIDSchema, value: TrelloIDSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdIdMembers: t.procedure
    .input(z.object({ id: TrelloIDSchema, value: TrelloIDSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdLabels: t.procedure
    .input(z.object({ id: TrelloIDSchema, color: z.string(), name: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdMarkAssociatedNotificationsRead: t.procedure
    .input(z.object({ id: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdIdLabelsIdLabel: t.procedure
    .input(z.object({ id: TrelloIDSchema, idLabel: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdIdMembersIdMember: t.procedure
    .input(z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdMembersVotedIdMember: t.procedure
    .input(z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardChecklistIdChecklistCheckItemIdCheckItem: t.procedure
    .input(
      z.object({
        idCard: TrelloIDSchema,
        idCheckItem: TrelloIDSchema,
        pos: PosStringOrNumberSchema.exactOptional(),
        idChecklist: TrelloIDSchema,
      }),
    )
    .output(CheckItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdChecklistsIdChecklist: t.procedure
    .input(z.object({ id: TrelloIDSchema, idChecklist: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
