import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IoK8sApiAuthenticationV1SelfSubjectReviewSchema,
  IoK8sApiAuthenticationV1TokenReviewSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
} from '../components'

const t = initTRPC.create()

export const apisRouter = t.router({
  getApisAuthenticationK8sIoV1: t.procedure
    .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisAuthenticationK8sIoV1Selfsubjectreviews: t.procedure
    .input(
      z.object({
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        pretty: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApiAuthenticationV1SelfSubjectReviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisAuthenticationK8sIoV1Tokenreviews: t.procedure
    .input(
      z.object({
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        pretty: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApiAuthenticationV1TokenReviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
