import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AddTriggerRequestSchema,
  AddTriggerResponseSchema,
  CriteriaOperandSchema,
  CriteriaSchema,
  GetAllTriggersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const triggersRouter = t.router({
  getTriggers: t.procedure
    .output(Schema.toStandardSchemaV1(GetAllTriggersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTriggers: t.procedure
    .input(Schema.toStandardSchemaV1(AddTriggerRequestSchema))
    .output(Schema.toStandardSchemaV1(AddTriggerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTriggersTrigger: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trigger: Schema.String,
          criteria: Schema.Union([CriteriaSchema, CriteriaOperandSchema]),
          name: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTriggersTrigger: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ trigger: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
