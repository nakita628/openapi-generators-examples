import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ActionsSchema, TargetIdsSchema } from '../components'

const t = initTRPC.create()

export const targetActionsRouter = t.router({
  postTargetActions: t.procedure
    .input(Schema.toStandardSchemaV1(TargetIdsSchema))
    .output(Schema.toStandardSchemaV1(ActionsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
