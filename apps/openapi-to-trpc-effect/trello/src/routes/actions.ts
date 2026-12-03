import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ActionFieldsSchema,
  ActionSchema,
  BoardFieldsSchema,
  BoardSchema,
  CardFieldsSchema,
  CardSchema,
  ListFieldsSchema,
  MemberFieldsSchema,
  MemberSchema,
  OrganizationFieldsSchema,
  OrganizationSchema,
  TrelloIDSchema,
  TrelloListSchema,
} from '../components'

const t = initTRPC.create()

export const actionsRouter = t.router({
  getActionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          display: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          entities: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          member: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('avatarHash,fullName,initials,username')),
          ),
          memberCreator: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          memberCreator_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('avatarHash,fullName,initials,username')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putActionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, text: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdField: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, field: ActionFieldsSchema })),
    )
    .output(Schema.toStandardSchemaV1(ActionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdBoard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, fields: Schema.optionalKey(BoardFieldsSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BoardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdCard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          fields: CardFieldsSchema.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          fields: ListFieldsSchema.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrelloListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          fields: MemberFieldsSchema.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdMemberCreator: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          fields: MemberFieldsSchema.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdOrganization: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          fields: OrganizationFieldsSchema.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putActionsIdText: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, value: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionReactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idAction: TrelloIDSchema,
          member: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          emoji: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionsIdActionReactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idAction: TrelloIDSchema,
          shortName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The primary `shortName` of the emoji to add. See [/emoji](#emoji)',
            }),
          ),
          skinVariation: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The `skinVariation` of the emoji to add. See [/emoji](#emoji)',
            }),
          ),
          native: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The emoji to add as a native unicode emoji. See [/emoji](#emoji)',
            }),
          ),
          unified: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The `unified` value of the emoji to add. See [/emoji](#emoji)',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionReactionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idAction: TrelloIDSchema,
          id: TrelloIDSchema,
          member: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          emoji: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActionsIdActionReactionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ idAction: TrelloIDSchema, id: TrelloIDSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionReactionsSummary: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ idAction: TrelloIDSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
