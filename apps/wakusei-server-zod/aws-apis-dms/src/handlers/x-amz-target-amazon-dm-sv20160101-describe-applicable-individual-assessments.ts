import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeApplicableIndividualAssessmentsResponseSchema,
  MigrationTypeValueSchema,
  StringSchema,
} from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeApplicableIndividualAssessments = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeApplicableIndividualAssessments',
    description:
      '<p>Provides a list of individual assessments that you can specify for a new premigration assessment run, given one or more parameters.</p> <p>If you specify an existing migration task, this operation provides the default individual assessments you can specify for that task. Otherwise, the specified parameters model elements of a possible migration task on which to base a premigration assessment run.</p> <p>To use these migration task modeling parameters, you must specify an existing replication instance, a source database engine, a target database engine, and a migration type. This combination of parameters potentially limits the default individual assessments available for an assessment run created for a corresponding migration task.</p> <p>If you specify no parameters, this operation provides a list of all possible individual assessments that you can specify for an assessment run. If you specify any one of the task modeling parameters, you must specify all of them or the operation cannot provide a list of individual assessments. The only parameter that you can specify alone is for an existing migration task. The specified task definition then determines the default list of individual assessments that you can specify in an assessment run for the task.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      ReplicationTaskArn: z
        .intersection(
          StringSchema,
          z
            .any()
            .meta({
              description:
                'Amazon Resource Name (ARN) of a migration task on which you want to base the default list of individual assessments.',
            }),
        )
        .exactOptional(),
      ReplicationInstanceArn: z
        .intersection(
          StringSchema,
          z
            .any()
            .meta({
              description:
                'ARN of a replication instance on which you want to base the default list of individual assessments.',
            }),
        )
        .exactOptional(),
      SourceEngineName: z
        .intersection(
          StringSchema,
          z
            .any()
            .meta({
              description:
                'Name of a database engine that the specified replication instance supports as a source.',
            }),
        )
        .exactOptional(),
      TargetEngineName: z
        .intersection(
          StringSchema,
          z
            .any()
            .meta({
              description:
                'Name of a database engine that the specified replication instance supports as a target.',
            }),
        )
        .exactOptional(),
      MigrationType: z
        .intersection(
          MigrationTypeValueSchema,
          z
            .any()
            .meta({
              description:
                'Name of the migration type that each provided individual assessment must support.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeApplicableIndividualAssessmentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
