import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  BoardSchema,
  CardSchema,
  MemberSchema,
  OrganizationSchema,
  TrelloIDSchema,
} from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 16834, {
              expected: 'a string of at most 16834 characters',
            }),
          ),
          idBoards: Schema.optionalKey(Schema.Union([Schema.Literal('mine'), TrelloIDSchema])),
          idOrganizations: Schema.optionalKey(Schema.String),
          idCards: Schema.optionalKey(Schema.String),
          modelTypes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          board_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('name,idOrganization')),
          ),
          boards_limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(1000)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          board_organization: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          card_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          cards_limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(1000)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          cards_page: Schema.Number.check(Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          card_board: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          card_list: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          card_members: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          card_stickers: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          card_attachments: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('false'))),
          organization_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('name,displayName')),
          ),
          organizations_limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('avatarHash,fullName,initials,username,confirmed'),
            ),
          ),
          members_limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          partial: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.Union([MemberSchema, CardSchema, BoardSchema, OrganizationSchema])),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 16394, {
              expected: 'a string of at most 16394 characters',
            }),
          ),
          limit: Schema.Number.check(Schema.isInt32(), Schema.isLessThanOrEqualTo(20)).pipe(
            Schema.withDecodingDefault(Effect.succeed(8)),
          ),
          idBoard: Schema.optionalKey(TrelloIDSchema),
          idOrganization: Schema.optionalKey(TrelloIDSchema),
          onlyOrgMembers: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MemberSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
