import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        trigger: z.string(),
        criteria: z.xor([CriteriaSchema, CriteriaOperandSchema]),
        name: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTriggersTrigger: t.procedure.input(z.object({ trigger: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
