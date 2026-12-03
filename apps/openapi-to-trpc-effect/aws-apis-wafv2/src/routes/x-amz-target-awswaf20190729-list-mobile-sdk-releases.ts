import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListMobileSdkReleasesRequestSchema,
  ListMobileSdkReleasesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729ListMobileSdkReleasesRouter = t.router({
  postXAmzTargetAWSWAF20190729ListMobileSdkReleases: t.procedure
    .input(Schema.toStandardSchemaV1(ListMobileSdkReleasesRequestSchema))
    .output(Schema.toStandardSchemaV1(ListMobileSdkReleasesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
