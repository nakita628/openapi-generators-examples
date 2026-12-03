import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  StreamsStatusStreamStatusSchema,
  StreamsTypesStreamTypeSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
} from '../components'

const t = initTRPC.create()

export const streamsRouter = t.router({
  postStreamsNameDisable: t.procedure
    .input(
      v.object({
        name: StreamsTypesStreamTypeSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStreamsNameEnable: t.procedure
    .input(
      v.object({
        name: StreamsTypesStreamTypeSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStreamsStatus: t.procedure
    .input(v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') }))
    .output(
      v.object({
        logs: StreamsStatusStreamStatusSchema,
        'logs.otel': StreamsStatusStreamStatusSchema,
        'logs.ecs': StreamsStatusStreamStatusSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
