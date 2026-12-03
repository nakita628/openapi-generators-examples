import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  IoK8sApiAuthorizationV1LocalSubjectAccessReviewSchema,
  IoK8sApiAuthorizationV1SelfSubjectAccessReviewSchema,
  IoK8sApiAuthorizationV1SelfSubjectRulesReviewSchema,
  IoK8sApiAuthorizationV1SubjectAccessReviewSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
} from '../components'

const t = initTRPC.create()

export const apisRouter = t.router({
  getApisAuthorizationK8sIoV1: t.procedure
    .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisAuthorizationK8sIoV1NamespacesNamespaceLocalsubjectaccessreviews: t.procedure
    .input(
      v.object({
        dryRun: v.optional(v.string()),
        fieldManager: v.optional(v.string()),
        fieldValidation: v.optional(v.string()),
        namespace: v.string(),
        pretty: v.optional(v.string()),
      }),
    )
    .output(IoK8sApiAuthorizationV1LocalSubjectAccessReviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisAuthorizationK8sIoV1Selfsubjectaccessreviews: t.procedure
    .input(
      v.partial(
        v.object({
          dryRun: v.string(),
          fieldManager: v.string(),
          fieldValidation: v.string(),
          pretty: v.string(),
        }),
      ),
    )
    .output(IoK8sApiAuthorizationV1SelfSubjectAccessReviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisAuthorizationK8sIoV1Selfsubjectrulesreviews: t.procedure
    .input(
      v.partial(
        v.object({
          dryRun: v.string(),
          fieldManager: v.string(),
          fieldValidation: v.string(),
          pretty: v.string(),
        }),
      ),
    )
    .output(IoK8sApiAuthorizationV1SelfSubjectRulesReviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisAuthorizationK8sIoV1Subjectaccessreviews: t.procedure
    .input(
      v.partial(
        v.object({
          dryRun: v.string(),
          fieldManager: v.string(),
          fieldValidation: v.string(),
          pretty: v.string(),
        }),
      ),
    )
    .output(IoK8sApiAuthorizationV1SubjectAccessReviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
