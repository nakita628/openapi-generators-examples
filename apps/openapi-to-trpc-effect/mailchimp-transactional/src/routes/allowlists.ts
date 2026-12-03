import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AllowlistsAddRequestSchema,
  AllowlistsAddResponseSchema,
  AllowlistsDeleteRequestSchema,
  AllowlistsDeleteResponseSchema,
  AllowlistsListRequestSchema,
  AllowlistsListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const allowlistsRouter = t.router({
  postAllowlistsAdd: t.procedure
    .input(Schema.toStandardSchemaV1(AllowlistsAddRequestSchema))
    .output(Schema.toStandardSchemaV1(AllowlistsAddResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAllowlistsList: t.procedure
    .input(Schema.toStandardSchemaV1(AllowlistsListRequestSchema))
    .output(Schema.toStandardSchemaV1(AllowlistsListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAllowlistsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(AllowlistsDeleteRequestSchema))
    .output(Schema.toStandardSchemaV1(AllowlistsDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
