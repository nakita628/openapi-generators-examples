import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateGrantRequestSchema, CreateGrantResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceCreateGrantRouter = t.router({
  postXAmzTargetTrentServiceCreateGrant: t.procedure
    .input(Schema.toStandardSchemaV1(CreateGrantRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateGrantResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
