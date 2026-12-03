import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateLocationFsxOpenZfsRequestSchema,
  CreateLocationFsxOpenZfsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceCreateLocationFsxOpenZfsRouter = t.router({
  postXAmzTargetFmrsServiceCreateLocationFsxOpenZfs: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLocationFsxOpenZfsRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateLocationFsxOpenZfsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
