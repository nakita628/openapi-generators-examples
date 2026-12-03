import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateLocationFsxLustreRequestSchema,
  CreateLocationFsxLustreResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceCreateLocationFsxLustreRouter = t.router({
  postXAmzTargetFmrsServiceCreateLocationFsxLustre: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLocationFsxLustreRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateLocationFsxLustreResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
