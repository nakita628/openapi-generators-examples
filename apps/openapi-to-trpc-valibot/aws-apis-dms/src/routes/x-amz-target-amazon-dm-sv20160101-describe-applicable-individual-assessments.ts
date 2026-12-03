import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeApplicableIndividualAssessmentsResponseSchema,
  MigrationTypeValueSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeApplicableIndividualAssessmentsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeApplicableIndividualAssessments: t.procedure
    .input(
      v.partial(
        v.object({
          MaxRecords: v.string(),
          Marker: v.string(),
          ReplicationTaskArn: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'Amazon Resource Name (ARN) of a migration task on which you want to base the default list of individual assessments.',
              ),
            ),
          ]),
          ReplicationInstanceArn: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'ARN of a replication instance on which you want to base the default list of individual assessments.',
              ),
            ),
          ]),
          SourceEngineName: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'Name of a database engine that the specified replication instance supports as a source.',
              ),
            ),
          ]),
          TargetEngineName: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'Name of a database engine that the specified replication instance supports as a target.',
              ),
            ),
          ]),
          MigrationType: v.intersect([
            MigrationTypeValueSchema,
            v.pipe(
              v.any(),
              v.description(
                'Name of the migration type that each provided individual assessment must support.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeApplicableIndividualAssessmentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
