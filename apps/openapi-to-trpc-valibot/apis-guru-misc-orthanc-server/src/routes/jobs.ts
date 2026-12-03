import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobs: t.procedure
    .input(v.partial(v.object({ expand: v.string() })))
    .output(
      v.pipe(
        v.any(),
        v.description(
          'JSON array containing either the jobs identifiers, or detailed information about the reported jobs (if `expand` argument is provided)',
        ),
        v.metadata({
          examples: [
            [
              '088d9652-7ca3-4dfc-ba70-8da881f13e7e',
              '1461a56a-f046-47c3-bf2c-ad891dff319a',
              '4e22e7a9-467f-4957-8ab5-4a86834e66e6',
              '...',
            ],
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.pipe(
        v.any(),
        v.description('JSON object detailing the job'),
        v.metadata({
          examples: [
            {
              CompletionTime: '20201227T161842.520129',
              Content: {
                ArchiveSizeMB: 22,
                Description: 'REST API',
                InstancesCount: 232,
                UncompressedSizeMB: 64,
              },
              CreationTime: '20201227T161836.428311',
              EffectiveRuntime: 6.081,
              ErrorCode: 0,
              ErrorDescription: 'Success',
              ID: '645ecb02-7c0e-4465-b767-df873222dcfb',
              Priority: 0,
              Progress: 100,
              State: 'Success',
              Timestamp: '20201228T160340.253201',
              Type: 'Media',
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobsIdCancel: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.pipe(v.any(), v.description('Empty JSON object in the case of a success')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobsIdPause: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.pipe(v.any(), v.description('Empty JSON object in the case of a success')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobsIdResubmit: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.pipe(v.any(), v.description('Empty JSON object in the case of a success')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobsIdResume: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.pipe(v.any(), v.description('Empty JSON object in the case of a success')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsIdKey: t.procedure.input(v.object({ id: v.string(), key: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
