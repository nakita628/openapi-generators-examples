import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const actionsRouter = t.router({
  getActionsIdAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idAction: Schema.String,
          display: Schema.optionalKey(Schema.String),
          entities: Schema.optionalKey(Schema.String),
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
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
  putActionsIdAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  deleteActionsIdAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ idAction: Schema.String, key: Schema.String, token: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionBoard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idAction: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionBoardField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idAction: Schema.String,
          field: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionCard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idAction: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionCardField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idAction: Schema.String,
          field: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionDisplay: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ idAction: Schema.String, key: Schema.String, token: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionEntities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ idAction: Schema.String, key: Schema.String, token: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idAction: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionListField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idAction: Schema.String,
          field: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idAction: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionMemberField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idAction: Schema.String,
          field: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionMemberCreator: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idAction: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionMemberCreatorField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idAction: Schema.String,
          field: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionOrganization: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idAction: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionOrganizationField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idAction: Schema.String,
          field: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putActionsIdActionText: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idAction: Schema.String,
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
  getActionsIdActionField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idAction: Schema.String,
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
