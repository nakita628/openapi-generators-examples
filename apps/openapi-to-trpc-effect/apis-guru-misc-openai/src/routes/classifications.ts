import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateClassificationRequestSchema,
  CreateClassificationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const classificationsRouter = t.router({
  postClassifications: t.procedure
    .input(Schema.toStandardSchemaV1(CreateClassificationRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateClassificationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
