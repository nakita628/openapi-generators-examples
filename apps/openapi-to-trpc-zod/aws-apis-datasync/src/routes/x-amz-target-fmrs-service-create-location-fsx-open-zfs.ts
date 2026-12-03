import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateLocationFsxOpenZfsRequestSchema,
  CreateLocationFsxOpenZfsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceCreateLocationFsxOpenZfsRouter = t.router({
  postXAmzTargetFmrsServiceCreateLocationFsxOpenZfs: t.procedure
    .input(CreateLocationFsxOpenZfsRequestSchema)
    .output(CreateLocationFsxOpenZfsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
