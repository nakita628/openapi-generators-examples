import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .output(Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisAuthorizationK8sIoV1NamespacesNamespaceLocalsubjectaccessreviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dryRun: Schema.optionalKey(Schema.String),
          fieldManager: Schema.optionalKey(Schema.String),
          fieldValidation: Schema.optionalKey(Schema.String),
          namespace: Schema.String,
          pretty: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApiAuthorizationV1LocalSubjectAccessReviewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisAuthorizationK8sIoV1Selfsubjectaccessreviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dryRun: Schema.optionalKey(Schema.String),
          fieldManager: Schema.optionalKey(Schema.String),
          fieldValidation: Schema.optionalKey(Schema.String),
          pretty: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApiAuthorizationV1SelfSubjectAccessReviewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisAuthorizationK8sIoV1Selfsubjectrulesreviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dryRun: Schema.optionalKey(Schema.String),
          fieldManager: Schema.optionalKey(Schema.String),
          fieldValidation: Schema.optionalKey(Schema.String),
          pretty: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApiAuthorizationV1SelfSubjectRulesReviewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisAuthorizationK8sIoV1Subjectaccessreviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dryRun: Schema.optionalKey(Schema.String),
          fieldManager: Schema.optionalKey(Schema.String),
          fieldValidation: Schema.optionalKey(Schema.String),
          pretty: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApiAuthorizationV1SubjectAccessReviewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
