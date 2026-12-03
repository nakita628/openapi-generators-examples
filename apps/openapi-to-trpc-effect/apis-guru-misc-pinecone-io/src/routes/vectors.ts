import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteRequestSchema,
  DeleteResponseSchema,
  FetchRequestSchema,
  FetchResponseSchema,
  UpdateRequestSchema,
  UpdateResponseSchema,
  UpsertRequestSchema,
  UpsertResponseSchema,
} from '../components'

const t = initTRPC.create()

export const vectorsRouter = t.router({
  postVectorsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVectorsFetch: t.procedure
    .input(Schema.toStandardSchemaV1(FetchRequestSchema))
    .output(Schema.toStandardSchemaV1(FetchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVectorsUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVectorsUpsert: t.procedure
    .input(Schema.toStandardSchemaV1(UpsertRequestSchema))
    .output(Schema.toStandardSchemaV1(UpsertResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
