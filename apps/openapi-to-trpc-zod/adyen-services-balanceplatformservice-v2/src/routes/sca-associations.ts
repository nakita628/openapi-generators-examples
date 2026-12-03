import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        entityType: ScaEntityTypeSchema,
        entityId: z.string().min(1).max(100),
        pageSize: z.int32().min(1).max(10),
        pageNumber: z.int32(),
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
