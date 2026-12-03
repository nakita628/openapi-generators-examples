import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImageFormatSchema } from '../components'

const t = initTRPC.create()

export const UserImageRouter = t.router({
  getUserImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          tag: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(ImageFormatSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headUserImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          tag: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(ImageFormatSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
