import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ApproveAssociationRequestSchema,
  ApproveAssociationResponseSchema,
  ListAssociationsResponseSchema,
  RemoveAssociationRequestSchema,
  ScaEntityTypeSchema,
} from '../components'

const t = initTRPC.create()

export const scaAssociationsRouter = t.router({
  getScaAssociations: t.procedure
    .input(
      v.object({
        entityType: ScaEntityTypeSchema,
        entityId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        pageSize: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(10),
        ),
        pageNumber: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(ListAssociationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScaAssociations: t.procedure.input(RemoveAssociationRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchScaAssociations: t.procedure
    .input(ApproveAssociationRequestSchema)
    .output(ApproveAssociationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
