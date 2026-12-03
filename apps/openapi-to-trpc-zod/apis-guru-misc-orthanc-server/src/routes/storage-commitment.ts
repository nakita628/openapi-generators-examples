import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const storageCommitmentRouter = t.router({
  getStorageCommitmentId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z
        .object({
          Failures: z
            .array(z.object({}))
            .meta({
              description:
                'List of failures that have been encountered during the storage commitment request',
            })
            .exactOptional(),
          RemoteAET: z
            .string()
            .meta({ description: 'AET of the remote DICOM modality' })
            .exactOptional(),
          Status: z
            .string()
            .meta({
              description:
                'Can be `Success`, `Failure`, or `Pending` (the latter means that no report has been received yet)',
            })
            .exactOptional(),
          Success: z
            .array(z.object({}))
            .meta({
              description:
                'List of DICOM instances that have been acknowledged by the remote modality, each one is reported as a JSON object containing the `SOPClassUID` and `SOPInstanceUID` DICOM tags',
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStorageCommitmentIdRemove: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
