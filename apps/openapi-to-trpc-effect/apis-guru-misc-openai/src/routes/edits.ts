import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateEditRequestSchema, CreateEditResponseSchema } from '../components'

const t = initTRPC.create()

export const editsRouter = t.router({
  postEdits: t.procedure
    .input(Schema.toStandardSchemaV1(CreateEditRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateEditResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
