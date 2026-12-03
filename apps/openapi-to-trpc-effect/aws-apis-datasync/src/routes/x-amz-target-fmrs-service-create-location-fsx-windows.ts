import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateLocationFsxWindowsRequestSchema,
  CreateLocationFsxWindowsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceCreateLocationFsxWindowsRouter = t.router({
  postXAmzTargetFmrsServiceCreateLocationFsxWindows: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLocationFsxWindowsRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateLocationFsxWindowsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
