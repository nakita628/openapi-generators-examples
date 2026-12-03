import { initTRPC, TRPCError } from '@trpc/server'
import { CreateLocationS3RequestSchema, CreateLocationS3ResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceCreateLocationS3Router = t.router({
  postXAmzTargetFmrsServiceCreateLocationS3: t.procedure
    .input(CreateLocationS3RequestSchema)
    .output(CreateLocationS3ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
