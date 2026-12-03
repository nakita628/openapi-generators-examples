import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CanaryNameSchema,
  DescribeCanariesLastRunResponseSchema,
  DescribeCanariesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const canariesRouter = t.router({
  postCanaries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          Names: Schema.optionalKey(
            Schema.Array(CanaryNameSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(5))
              .annotate({
                description:
                  '<p>Use this parameter to return only canaries that match the names that you specify here. You can specify as many as five canary names.</p> <p>If you specify this parameter, the operation is successful only if you have authorization to view all the canaries that you specify in your request. If you do not have permission to view any of the canaries, the request fails with a 403 response.</p> <p>You are required to use this parameter if you are logged on to a user or role that has an IAM policy that restricts which canaries that you are allowed to view. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Restricted.html"> Limiting a user to viewing specific canaries</a>.</p>',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeCanariesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCanariesLastRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          Names: Schema.optionalKey(
            Schema.Array(CanaryNameSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(5))
              .annotate({
                description:
                  '<p>Use this parameter to return only canaries that match the names that you specify here. You can specify as many as five canary names.</p> <p>If you specify this parameter, the operation is successful only if you have authorization to view all the canaries that you specify in your request. If you do not have permission to view any of the canaries, the request fails with a 403 response.</p> <p>You are required to use the <code>Names</code> parameter if you are logged on to a user or role that has an IAM policy that restricts which canaries that you are allowed to view. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Restricted.html"> Limiting a user to viewing specific canaries</a>.</p>',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeCanariesLastRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
