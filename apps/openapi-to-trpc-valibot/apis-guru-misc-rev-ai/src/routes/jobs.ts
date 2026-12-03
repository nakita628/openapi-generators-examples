import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { JobSchema, SubmitJobMediaUrlOptionsSchema, TranscriptSchema } from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobs: t.procedure
    .input(
      v.partial(v.object({ limit: v.pipe(v.number(), v.integer()), starting_after: v.string() })),
    )
    .output(v.array(JobSchema))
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
    .input(v.object({ id: v.string() }))
    .output(JobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJobsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getJobsIdCaptions: t.procedure
    .input(
      v.object({ id: v.string(), speaker_channel: v.optional(v.pipe(v.number(), v.integer())) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsIdTranscript: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TranscriptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
