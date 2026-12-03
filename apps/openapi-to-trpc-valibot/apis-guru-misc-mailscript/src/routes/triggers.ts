import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AddTriggerRequestSchema,
  AddTriggerResponseSchema,
  CriteriaOperandSchema,
  CriteriaSchema,
  GetAllTriggersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const triggersRouter = t.router({
  getTriggers: t.procedure.output(GetAllTriggersResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTriggers: t.procedure
    .input(AddTriggerRequestSchema)
    .output(AddTriggerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTriggersTrigger: t.procedure
    .input(
      v.object({
        trigger: v.string(),
        criteria: v.union([CriteriaSchema, CriteriaOperandSchema]),
        name: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTriggersTrigger: t.procedure.input(v.object({ trigger: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
