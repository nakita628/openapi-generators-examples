import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeApplicableIndividualAssessmentsResponseSchema,
  MigrationTypeValueSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeApplicableIndividualAssessmentsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeApplicableIndividualAssessments: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
