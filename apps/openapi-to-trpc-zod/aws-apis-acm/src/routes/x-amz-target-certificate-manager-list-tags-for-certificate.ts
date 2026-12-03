import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListTagsForCertificateRequestSchema,
  ListTagsForCertificateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCertificateManagerListTagsForCertificateRouter = t.router({
  postXAmzTargetCertificateManagerListTagsForCertificate: t.procedure
    .input(ListTagsForCertificateRequestSchema)
    .output(ListTagsForCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
