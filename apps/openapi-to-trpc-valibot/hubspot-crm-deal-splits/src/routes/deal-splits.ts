import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchInputPublicObjectIdSchema,
  BatchResponseDealToDealSplitsSchema,
  PublicDealSplitsBatchCreateRequestSchema,
} from '../components'

const t = initTRPC.create()

export const dealSplitsRouter = t.router({
  postDealSplits202609BatchRead: t.procedure
    .input(BatchInputPublicObjectIdSchema)
    .output(BatchResponseDealToDealSplitsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDealSplits202609BatchUpsert: t.procedure
    .input(PublicDealSplitsBatchCreateRequestSchema)
    .output(BatchResponseDealToDealSplitsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
