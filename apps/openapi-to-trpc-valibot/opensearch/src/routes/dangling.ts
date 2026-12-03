import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CommonAcknowledgedResponseBaseSchema,
  CommonDurationSchema,
  CommonNameSchema,
  CommonStringOrStringArraySchema,
  CommonUuidSchema,
  DanglingIndicesListDanglingIndicesDanglingIndexSchema,
  NodesCommonNodesResponseBaseSchema,
} from '../components'

const t = initTRPC.create()

export const danglingRouter = t.router({
  getDangling: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.intersect([
        NodesCommonNodesResponseBaseSchema,
        v.object({
          cluster_name: v.optional(CommonNameSchema),
          dangling_indices: v.array(DanglingIndicesListDanglingIndicesDanglingIndexSchema),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDanglingIndexUuid: t.procedure
    .input(
      v.object({
        index_uuid: CommonUuidSchema,
        accept_data_loss: v.boolean(),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDanglingIndexUuid: t.procedure
    .input(
      v.object({
        index_uuid: CommonUuidSchema,
        accept_data_loss: v.boolean(),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
