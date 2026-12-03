import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const storageCommitmentRouter = t.router({
  getStorageCommitmentId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.pipe(
        v.partial(
          v.object({
            Failures: v.pipe(
              v.array(v.object({})),
              v.description(
                'List of failures that have been encountered during the storage commitment request',
              ),
            ),
            RemoteAET: v.pipe(v.string(), v.description('AET of the remote DICOM modality')),
            Status: v.pipe(
              v.string(),
              v.description(
                'Can be `Success`, `Failure`, or `Pending` (the latter means that no report has been received yet)',
              ),
            ),
            Success: v.pipe(
              v.array(v.object({})),
              v.description(
                'List of DICOM instances that have been acknowledged by the remote modality, each one is reported as a JSON object containing the `SOPClassUID` and `SOPInstanceUID` DICOM tags',
              ),
            ),
          }),
        ),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStorageCommitmentIdRemove: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
