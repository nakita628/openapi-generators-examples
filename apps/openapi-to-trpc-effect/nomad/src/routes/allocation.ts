import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AllocStopResponseSchema, AllocationSchema, ServiceRegistrationSchema } from '../components'

const t = initTRPC.create()

export const allocationRouter = t.router({
  getAllocationAllocID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          wait: Schema.optionalKey(Schema.String),
          stale: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          next_token: Schema.optionalKey(Schema.String),
          allocID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AllocationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAllocationAllocIDServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          wait: Schema.optionalKey(Schema.String),
          stale: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          next_token: Schema.optionalKey(Schema.String),
          allocID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ServiceRegistrationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAllocationAllocIDStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          wait: Schema.optionalKey(Schema.String),
          stale: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          next_token: Schema.optionalKey(Schema.String),
          allocID: Schema.String,
          no_shutdown_delay: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AllocStopResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
