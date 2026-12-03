import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LinkCollectionSchema, TagSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const UserRouter = t.router({
  getUserUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ UserId: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ UserId: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ UserId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ UserId: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdPermissions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ UserId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ UserId: Schema.String, TagId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ UserId: Schema.String, TagId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ UserId: Schema.String, TagId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdTags: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ UserId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
