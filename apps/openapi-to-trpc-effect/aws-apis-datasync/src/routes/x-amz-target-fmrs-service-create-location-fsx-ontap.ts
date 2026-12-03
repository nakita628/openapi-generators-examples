import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateLocationFsxOntapRequestSchema,
  CreateLocationFsxOntapResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceCreateLocationFsxOntapRouter = t.router({
  postXAmzTargetFmrsServiceCreateLocationFsxOntap: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLocationFsxOntapRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateLocationFsxOntapResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
