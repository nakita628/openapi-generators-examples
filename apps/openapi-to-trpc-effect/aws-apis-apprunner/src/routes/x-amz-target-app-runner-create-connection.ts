import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateConnectionRequestSchema, CreateConnectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerCreateConnectionRouter = t.router({
  postXAmzTargetAppRunnerCreateConnection: t.procedure
    .input(Schema.toStandardSchemaV1(CreateConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateConnectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
