import { initTRPC, TRPCError } from '@trpc/server'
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
    .input(DeleteRequestSchema)
    .output(DeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVectorsFetch: t.procedure
    .input(FetchRequestSchema)
    .output(FetchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVectorsUpdate: t.procedure
    .input(UpdateRequestSchema)
    .output(UpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVectorsUpsert: t.procedure
    .input(UpsertRequestSchema)
    .output(UpsertResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
