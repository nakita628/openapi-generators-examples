import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListTagsForCertificateRequestSchema,
  ListTagsForCertificateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCertificateManagerListTagsForCertificateRouter = t.router({
  postXAmzTargetCertificateManagerListTagsForCertificate: t.procedure
    .input(Schema.toStandardSchemaV1(ListTagsForCertificateRequestSchema))
    .output(Schema.toStandardSchemaV1(ListTagsForCertificateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
