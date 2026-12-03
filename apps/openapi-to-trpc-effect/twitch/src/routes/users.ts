import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetUserActiveExtensionsResponseSchema,
  GetUserBlockListResponseSchema,
  GetUserExtensionsResponseSchema,
  GetUsersResponseSchema,
  UpdateUserExtensionsBodySchema,
  UpdateUserExtensionsResponseSchema,
  UpdateUserResponseSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          login: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ description: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(UpdateUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersBlocks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUserBlockListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersBlocks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_user_id: Schema.String,
          source_context: Schema.optionalKey(Schema.Literals(['chat', 'whisper'])),
          reason: Schema.optionalKey(Schema.Literals(['harassment', 'spam', 'other'])),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersBlocks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_user_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersExtensionsList: t.procedure
    .output(Schema.toStandardSchemaV1(GetUserExtensionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersExtensions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(GetUserActiveExtensionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersExtensions: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateUserExtensionsBodySchema))
    .output(Schema.toStandardSchemaV1(UpdateUserExtensionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
