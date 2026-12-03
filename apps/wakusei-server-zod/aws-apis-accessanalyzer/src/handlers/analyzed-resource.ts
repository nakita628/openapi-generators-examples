import { os } from '@orpc/server'
import * as z from 'zod'
import { ListAnalyzedResourcesResponseSchema } from '../components'

export const postAnalyzedResource = os
  .route({
    method: 'POST',
    path: '/analyzed-resource',
    description:
      'Retrieves a list of resources of the specified type that have been analyzed by the specified analyzer..',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      analyzerArn: z
        .string()
        .regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
        .meta({
          description:
            'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve a list of analyzed resources from.',
        }),
      resourceType: z
        .enum([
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
        ])
        .meta({ description: 'The type of resource.' })
        .exactOptional(),
    }),
  )
  .output(ListAnalyzedResourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
