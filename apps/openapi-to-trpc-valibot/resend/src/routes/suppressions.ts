import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BatchAddSuppressionsOptionsSchema,
  BatchAddSuppressionsResponseSuccessSchema,
  BatchRemoveSuppressionsOptionsSchema,
  BatchRemoveSuppressionsResponseSuccessSchema,
  CreateSuppressionOptionsSchema,
  CreateSuppressionResponseSuccessSchema,
  GetSuppressionResponseSuccessSchema,
  ListSuppressionsResponseSuccessSchema,
  RemoveSuppressionResponseSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const suppressionsRouter = t.router({
  getSuppressions: t.procedure
    .input(
      v.partial(
        v.object({
          origin: v.picklist(['bounce', 'complaint', 'manual']),
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          after: v.string(),
          before: v.string(),
        }),
      ),
    )
    .output(ListSuppressionsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSuppressions: t.procedure
    .input(CreateSuppressionOptionsSchema)
    .output(CreateSuppressionResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSuppressionsBatchAdd: t.procedure
    .input(BatchAddSuppressionsOptionsSchema)
    .output(BatchAddSuppressionsResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSuppressionsBatchRemove: t.procedure
    .input(BatchRemoveSuppressionsOptionsSchema)
    .output(BatchRemoveSuppressionsResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuppressionsSuppression: t.procedure
    .input(v.object({ suppression: v.string() }))
    .output(GetSuppressionResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuppressionsSuppression: t.procedure
    .input(v.object({ suppression: v.string() }))
    .output(RemoveSuppressionResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
