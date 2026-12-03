import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LinkCollectionSchema, LinkSchema } from '../components'

const t = initTRPC.create()

export const UsersRouter = t.router({
  getUsers: t.procedure.output(Schema.toStandardSchemaV1(LinkCollectionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsers: t.procedure.output(Schema.toStandardSchemaV1(LinkSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersTagTagId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ TagId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTags: t.procedure.output(Schema.toStandardSchemaV1(LinkCollectionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
