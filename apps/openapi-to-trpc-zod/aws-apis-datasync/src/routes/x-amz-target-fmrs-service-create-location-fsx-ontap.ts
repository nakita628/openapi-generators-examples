import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateLocationFsxOntapRequestSchema,
  CreateLocationFsxOntapResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceCreateLocationFsxOntapRouter = t.router({
  postXAmzTargetFmrsServiceCreateLocationFsxOntap: t.procedure
    .input(CreateLocationFsxOntapRequestSchema)
    .output(CreateLocationFsxOntapResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
