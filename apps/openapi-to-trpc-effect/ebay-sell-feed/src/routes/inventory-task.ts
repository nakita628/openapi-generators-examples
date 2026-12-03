import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateInventoryTaskRequestSchema,
  InventoryTaskCollectionSchema,
  InventoryTaskSchema,
} from '../components'

const t = initTRPC.create()

export const inventoryTaskRouter = t.router({
  getInventoryTask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feed_type: Schema.optionalKey(Schema.String),
          schedule_id: Schema.optionalKey(Schema.String),
          look_back_days: Schema.optionalKey(Schema.String),
          date_range: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InventoryTaskCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInventoryTask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        CreateInventoryTaskRequestSchema.annotate({
          description:
            'The request payload containing the version, feedType, and optional filterCriteria.',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInventoryTaskTaskId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(InventoryTaskSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
