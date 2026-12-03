import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchInputPublicObjectIdSchema,
  BatchResponseDealToDealSplitsSchema,
  PublicDealSplitsBatchCreateRequestSchema,
} from '../components'

const t = initTRPC.create()

export const dealSplitsRouter = t.router({
  postDealSplits202609BatchRead: t.procedure
    .input(Schema.toStandardSchemaV1(BatchInputPublicObjectIdSchema))
    .output(Schema.toStandardSchemaV1(BatchResponseDealToDealSplitsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDealSplits202609BatchUpsert: t.procedure
    .input(Schema.toStandardSchemaV1(PublicDealSplitsBatchCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchResponseDealToDealSplitsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
