import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListCertificatesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListCertificatesRouter = t.router({
  postXAmzTargetTransferServiceListCertificates: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListCertificatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
