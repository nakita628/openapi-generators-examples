import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateWorkflowSchema, ResponseSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  post: t.procedure
    .input(Schema.toStandardSchemaV1(CreateWorkflowSchema))
    .output(Schema.toStandardSchemaV1(ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
