import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        index_uuid: TypesUuidSchema,
        accept_data_loss: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDanglingIndexUuid: t.procedure
    .input(
      z.object({
        index_uuid: TypesUuidSchema,
        accept_data_loss: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDangling: t.procedure
    .output(
      z.object({
        dangling_indices: z.array(DanglingIndicesListDanglingIndicesDanglingIndexSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
