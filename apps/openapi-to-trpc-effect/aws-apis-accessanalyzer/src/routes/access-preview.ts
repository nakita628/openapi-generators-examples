import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ConfigurationSchema,
  CreateAccessPreviewResponseSchema,
  CriterionSchema,
  GetAccessPreviewResponseSchema,
  ListAccessPreviewFindingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const accessPreviewRouter = t.router({
  putAccessPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analyzerArn: Schema.String.check(
            Schema.isPattern(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
          ).annotate({
            description:
              'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the account analyzer</a> used to generate the access preview. You can only create an access preview for analyzers with an <code>Account</code> type and <code>Active</code> status.',
          }),
          configurations: Schema.Record(Schema.String, ConfigurationSchema).annotate({
            description:
              'Access control configuration for your resource that is used to generate the access preview. The access preview includes findings for external access allowed to the resource with the proposed access control configuration. The configuration must contain exactly one element.',
          }),
          clientToken: Schema.optionalKey(
            Schema.String.annotate({ description: 'A client token.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateAccessPreviewResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccessPreviewAccessPreviewIdAnalyzerArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accessPreviewId: Schema.String.check(
            Schema.isPattern(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/),
          ),
          analyzerArn: Schema.String.check(
            Schema.isPattern(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAccessPreviewResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccessPreviewAccessPreviewId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accessPreviewId: Schema.String.check(
            Schema.isPattern(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/),
          ),
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          analyzerArn: Schema.String.check(
            Schema.isPattern(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
          ).annotate({
            description:
              'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> used to generate the access.',
          }),
          filter: Schema.optionalKey(
            Schema.Record(Schema.String, CriterionSchema).annotate({
              description: 'Criteria to filter the returned findings.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAccessPreviewFindingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
