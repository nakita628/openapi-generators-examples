import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateBlockListRequestSchema,
  GetBlockListResponseSchema,
  ListBlockListResponseSchema,
  ResponseSchema,
  UpdateBlockListRequestSchema,
} from '../components'

const t = initTRPC.create()

export const blocklistsRouter = t.router({
  getBlocklists: t.procedure
    .output(Schema.toStandardSchemaV1(ListBlockListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBlocklists: t.procedure
    .input(Schema.toStandardSchemaV1(CreateBlockListRequestSchema))
    .output(Schema.toStandardSchemaV1(ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlocklistsName: t.procedure
    .output(Schema.toStandardSchemaV1(GetBlockListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBlocklistsName: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateBlockListRequestSchema))
    .output(Schema.toStandardSchemaV1(ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBlocklistsName: t.procedure
    .output(Schema.toStandardSchemaV1(ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
