import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  getJobsBatch: t.procedure.output(LinkCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postJobsBatch: t.procedure
    .input(BatchJobInstructionSchema)
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJobsBatchJobId: t.procedure.input(v.object({ JobId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getJobsBatchJobIdInfo: t.procedure
    .input(v.object({ JobId: v.string() }))
    .output(JobInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsBatchJobIdProgress: t.procedure.input(v.object({ JobId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getJobsBatchJobIdStatus: t.procedure.input(v.object({ JobId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getJobsCis: t.procedure.output(LinkCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postJobsCis: t.procedure
    .input(CisJobInstructionBaseSchema)
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJobsCisJobId: t.procedure.input(v.object({ JobId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getJobsCisJobIdInfo: t.procedure
    .input(v.object({ JobId: v.string() }))
    .output(JobInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsCisJobIdProgress: t.procedure.input(v.object({ JobId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getJobsCisJobIdStatus: t.procedure.input(v.object({ JobId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getJobsDps: t.procedure.output(LinkCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postJobsDps: t.procedure
    .input(DpsJobInstructionSchema)
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJobsDpsJobId: t.procedure.input(v.object({ JobId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getJobsDpsJobIdInfo: t.procedure
    .input(v.object({ JobId: v.string() }))
    .output(JobInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsDpsJobIdProgress: t.procedure.input(v.object({ JobId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getJobsDpsJobIdStatus: t.procedure.input(v.object({ JobId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getJobsEmployerEmployerId: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsPayRuns: t.procedure.output(LinkCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postJobsPayRuns: t.procedure
    .input(PayRunJobInstructionSchema)
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJobsPayRunsJobId: t.procedure.input(v.object({ JobId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getJobsPayRunsJobIdInfo: t.procedure
    .input(v.object({ JobId: v.string() }))
    .output(JobInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsPayRunsJobIdProgress: t.procedure.input(v.object({ JobId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getJobsPayRunsJobIdStatus: t.procedure.input(v.object({ JobId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getJobsRti: t.procedure.output(LinkCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postJobsRti: t.procedure
    .input(RtiJobInstructionSchema)
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJobsRtiJobId: t.procedure.input(v.object({ JobId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getJobsRtiJobIdInfo: t.procedure
    .input(v.object({ JobId: v.string() }))
    .output(JobInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsRtiJobIdProgress: t.procedure.input(v.object({ JobId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getJobsRtiJobIdStatus: t.procedure.input(v.object({ JobId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getJobsThirdParty: t.procedure.output(LinkCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postJobsThirdParty: t.procedure
    .input(ThirdPartyJobInstructionSchema)
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJobsThirdPartyJobId: t.procedure.input(v.object({ JobId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getJobsThirdPartyJobIdInfo: t.procedure
    .input(v.object({ JobId: v.string() }))
    .output(JobInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsThirdPartyJobIdProgress: t.procedure.input(v.object({ JobId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getJobsThirdPartyJobIdStatus: t.procedure.input(v.object({ JobId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
