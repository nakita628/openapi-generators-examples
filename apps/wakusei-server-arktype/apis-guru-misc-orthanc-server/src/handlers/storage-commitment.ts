import { os } from '@orpc/server'
import { type } from 'arktype'

export const getStorageCommitmentId = os
  .route({
    method: 'GET',
    path: '/storage-commitment/{id}',
    tags: ['Networking'],
    summary: 'Get storage commitment report',
    description:
      'Get the storage commitment report whose identifier is provided in the URL: https://book.orthanc-server.com/users/storage-commitment.html#storage-commitment-scu',
  })
  .input(type({ id: type('string') }))
  .output(
    type({
      'Failures?': type(type({}))
        .array()
        .describe(
          'List of failures that have been encountered during the storage commitment request',
        ),
      'RemoteAET?': type('string').describe('AET of the remote DICOM modality'),
      'Status?': type('string').describe(
        'Can be `Success`, `Failure`, or `Pending` (the latter means that no report has been received yet)',
      ),
      'Success?': type(type({}))
        .array()
        .describe(
          'List of DICOM instances that have been acknowledged by the remote modality, each one is reported as a JSON object containing the `SOPClassUID` and `SOPInstanceUID` DICOM tags',
        ),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStorageCommitmentIdRemove = os
  .route({
    method: 'POST',
    path: '/storage-commitment/{id}/remove',
    tags: ['Networking'],
    summary: 'Remove after storage commitment',
    description:
      'Remove out of Orthanc, the DICOM instances that have been reported to have been properly received the storage commitment report whose identifier is provided in the URL. This is only possible if the `Status` of the storage commitment report is `Success`. https://book.orthanc-server.com/users/storage-commitment.html#removing-the-instances',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
