import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DanglingIndicesListDanglingIndicesDanglingIndexSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesUuidSchema,
} from '../components'

const t = initTRPC.create()

export const danglingRouter = t.router({
  postDanglingIndexUuid: t.procedure
    .input(
      v.object({
        index_uuid: TypesUuidSchema,
        accept_data_loss: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDanglingIndexUuid: t.procedure
    .input(
      v.object({
        index_uuid: TypesUuidSchema,
        accept_data_loss: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDangling: t.procedure
    .output(
      v.object({
        dangling_indices: v.array(DanglingIndicesListDanglingIndicesDanglingIndexSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
