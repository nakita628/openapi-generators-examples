import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchJobInstructionSchema,
  CisJobInstructionBaseSchema,
  DpsJobInstructionSchema,
  JobInfoSchema,
  LinkCollectionSchema,
  LinkSchema,
  PayRunJobInstructionSchema,
  RtiJobInstructionSchema,
  ThirdPartyJobInstructionSchema,
} from '../components'

const t = initTRPC.create()

export const JobsRouter = t.router({
  getJobsBatch: t.procedure.output(Schema.toStandardSchemaV1(LinkCollectionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postJobsBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchJobInstructionSchema))
    .output(Schema.toStandardSchemaV1(LinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJobsBatchJobId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsBatchJobIdInfo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })))
    .output(Schema.toStandardSchemaV1(JobInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsBatchJobIdProgress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsBatchJobIdStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsCis: t.procedure.output(Schema.toStandardSchemaV1(LinkCollectionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postJobsCis: t.procedure
    .input(Schema.toStandardSchemaV1(CisJobInstructionBaseSchema))
    .output(Schema.toStandardSchemaV1(LinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJobsCisJobId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsCisJobIdInfo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })))
    .output(Schema.toStandardSchemaV1(JobInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsCisJobIdProgress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsCisJobIdStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsDps: t.procedure.output(Schema.toStandardSchemaV1(LinkCollectionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postJobsDps: t.procedure
    .input(Schema.toStandardSchemaV1(DpsJobInstructionSchema))
    .output(Schema.toStandardSchemaV1(LinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJobsDpsJobId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsDpsJobIdInfo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })))
    .output(Schema.toStandardSchemaV1(JobInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsDpsJobIdProgress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsDpsJobIdStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsEmployerEmployerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsPayRuns: t.procedure.output(Schema.toStandardSchemaV1(LinkCollectionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postJobsPayRuns: t.procedure
    .input(Schema.toStandardSchemaV1(PayRunJobInstructionSchema))
    .output(Schema.toStandardSchemaV1(LinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJobsPayRunsJobId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsPayRunsJobIdInfo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })))
    .output(Schema.toStandardSchemaV1(JobInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsPayRunsJobIdProgress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsPayRunsJobIdStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsRti: t.procedure.output(Schema.toStandardSchemaV1(LinkCollectionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postJobsRti: t.procedure
    .input(Schema.toStandardSchemaV1(RtiJobInstructionSchema))
    .output(Schema.toStandardSchemaV1(LinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJobsRtiJobId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsRtiJobIdInfo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })))
    .output(Schema.toStandardSchemaV1(JobInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsRtiJobIdProgress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsRtiJobIdStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsThirdParty: t.procedure
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobsThirdParty: t.procedure
    .input(Schema.toStandardSchemaV1(ThirdPartyJobInstructionSchema))
    .output(Schema.toStandardSchemaV1(LinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJobsThirdPartyJobId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsThirdPartyJobIdInfo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })))
    .output(Schema.toStandardSchemaV1(JobInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsThirdPartyJobIdProgress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsThirdPartyJobIdStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
