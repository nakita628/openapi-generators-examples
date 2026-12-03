import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UserItemDataDtoSchema } from '../components'

const t = initTRPC.create()

export const UserFavoriteItemsRouter = t.router({
  postUserFavoriteItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          itemId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserItemDataDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserFavoriteItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          itemId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserItemDataDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
