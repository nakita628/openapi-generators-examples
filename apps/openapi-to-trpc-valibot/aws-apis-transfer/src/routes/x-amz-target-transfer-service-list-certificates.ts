import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListCertificatesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListCertificatesRouter = t.router({
  postXAmzTargetTransferServiceListCertificates: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListCertificatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
