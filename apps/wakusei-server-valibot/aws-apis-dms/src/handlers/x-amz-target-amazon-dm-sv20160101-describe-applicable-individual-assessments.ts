import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      ReplicationTaskArn: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Amazon Resource Name (ARN) of a migration task on which you want to base the default list of individual assessments.',
            ),
          ),
        ]),
      ),
      ReplicationInstanceArn: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'ARN of a replication instance on which you want to base the default list of individual assessments.',
            ),
          ),
        ]),
      ),
      SourceEngineName: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Name of a database engine that the specified replication instance supports as a source.',
            ),
          ),
        ]),
      ),
      TargetEngineName: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Name of a database engine that the specified replication instance supports as a target.',
            ),
          ),
        ]),
      ),
      MigrationType: v.optional(
        v.intersect([
          MigrationTypeValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'Name of the migration type that each provided individual assessment must support.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeApplicableIndividualAssessmentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
