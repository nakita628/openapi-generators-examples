import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateChannelTypeRequestSchema,
  CreateChannelTypeResponseSchema,
  ListChannelTypesResponseSchema,
  ResponseSchema,
  UpdateChannelTypeRequestSchema,
  UpdateChannelTypeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const channeltypesRouter = t.router({
  getChanneltypes: t.procedure
    .output(Schema.toStandardSchemaV1(ListChannelTypesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChanneltypes: t.procedure
    .input(Schema.toStandardSchemaV1(CreateChannelTypeRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateChannelTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChanneltypesName: t.procedure.output(Schema.toStandardSchemaV1(ResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putChanneltypesName: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateChannelTypeRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateChannelTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChanneltypesName: t.procedure
    .output(Schema.toStandardSchemaV1(ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
