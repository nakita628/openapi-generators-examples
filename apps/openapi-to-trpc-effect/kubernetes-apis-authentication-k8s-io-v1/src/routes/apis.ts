import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  IoK8sApiAuthenticationV1SelfSubjectReviewSchema,
  IoK8sApiAuthenticationV1TokenReviewSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
} from '../components'

const t = initTRPC.create()

export const apisRouter = t.router({
  getApisAuthenticationK8sIoV1: t.procedure
    .output(Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisAuthenticationK8sIoV1Selfsubjectreviews: t.procedure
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
    .output(Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1SelfSubjectReviewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisAuthenticationK8sIoV1Tokenreviews: t.procedure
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
    .output(Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1TokenReviewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
