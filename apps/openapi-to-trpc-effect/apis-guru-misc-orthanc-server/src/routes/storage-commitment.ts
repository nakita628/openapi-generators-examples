import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const storageCommitmentRouter = t.router({
  getStorageCommitmentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Failures: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                'List of failures that have been encountered during the storage commitment request',
            }),
          ),
          RemoteAET: Schema.optionalKey(
            Schema.String.annotate({ description: 'AET of the remote DICOM modality' }),
          ),
          Status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Can be `Success`, `Failure`, or `Pending` (the latter means that no report has been received yet)',
            }),
          ),
          Success: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                'List of DICOM instances that have been acknowledged by the remote modality, each one is reported as a JSON object containing the `SOPClassUID` and `SOPInstanceUID` DICOM tags',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStorageCommitmentIdRemove: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
