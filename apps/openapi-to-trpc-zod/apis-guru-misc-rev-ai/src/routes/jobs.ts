import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { JobSchema, SubmitJobMediaUrlOptionsSchema, TranscriptSchema } from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobs: t.procedure
    .input(z.object({ limit: z.int().exactOptional(), starting_after: z.string().exactOptional() }))
    .output(z.array(JobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobs: t.procedure
    .input(SubmitJobMediaUrlOptionsSchema)
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(JobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJobsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getJobsIdCaptions: t.procedure
    .input(z.object({ id: z.string(), speaker_channel: z.int().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsIdTranscript: t.procedure
    .input(z.object({ id: z.string() }))
    .output(TranscriptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
