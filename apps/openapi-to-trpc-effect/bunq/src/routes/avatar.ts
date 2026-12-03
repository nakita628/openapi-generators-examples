import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AvatarCreateSchema, AvatarReadSchema, AvatarSchema } from '../components'

const t = initTRPC.create()

export const avatarRouter = t.router({
  postAvatar: t.procedure
    .input(Schema.toStandardSchemaV1(AvatarSchema))
    .output(Schema.toStandardSchemaV1(AvatarCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAvatarItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(AvatarReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
