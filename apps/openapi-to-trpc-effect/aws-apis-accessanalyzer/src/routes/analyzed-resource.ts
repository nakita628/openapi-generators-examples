import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListAnalyzedResourcesResponseSchema } from '../components'

const t = initTRPC.create()

export const analyzedResourceRouter = t.router({
  postAnalyzedResource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          analyzerArn: Schema.String.check(
            Schema.isPattern(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
          ).annotate({
            description:
              'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve a list of analyzed resources from.',
          }),
          resourceType: Schema.optionalKey(
            Schema.Literals([
              'AWS::S3::Bucket',
              'AWS::IAM::Role',
              'AWS::SQS::Queue',
              'AWS::Lambda::Function',
              'AWS::Lambda::LayerVersion',
              'AWS::KMS::Key',
              'AWS::SecretsManager::Secret',
              'AWS::EFS::FileSystem',
              'AWS::EC2::Snapshot',
              'AWS::ECR::Repository',
              'AWS::RDS::DBSnapshot',
              'AWS::RDS::DBClusterSnapshot',
              'AWS::SNS::Topic',
            ]).annotate({ description: 'The type of resource.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAnalyzedResourcesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
