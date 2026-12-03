import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListRegistriesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListRegistriesRouter = t.router({
  postXAmzTargetAWSGlueListRegistries: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListRegistriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
