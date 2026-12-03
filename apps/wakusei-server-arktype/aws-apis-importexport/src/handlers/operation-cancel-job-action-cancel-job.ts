import { os } from '@orpc/server'
import { type } from 'arktype'

export const getOperationCancelJobActionCancelJob = os
  .route({
    method: 'GET',
    path: '/#Operation=CancelJob&Action=CancelJob',
    description:
      'This operation cancels a specified job. Only the job owner can cancel it. The operation fails if the job has already started or is complete.',
    successDescription: 'Success',
  })
  .input(
    type({
      AWSAccessKeyId: type('string'),
      Action: type("'CancelJob'"),
      SignatureMethod: type('string'),
      SignatureVersion: type('string'),
      Timestamp: type('string'),
      Version: type("'2010-06-01'"),
      Signature: type('string'),
      JobId: type('string').describe('A unique identifier which refers to a particular job.'),
      'APIVersion?': type('string').describe('Specifies the version of the client tool.'),
      Operation: type("'CancelJob'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOperationCancelJobActionCancelJob = os
  .route({
    method: 'POST',
    path: '/#Operation=CancelJob&Action=CancelJob',
    description:
      'This operation cancels a specified job. Only the job owner can cancel it. The operation fails if the job has already started or is complete.',
    successDescription: 'Success',
  })
  .input(
    type({
      AWSAccessKeyId: type('string'),
      Action: type("'CancelJob'"),
      SignatureMethod: type('string'),
      SignatureVersion: type('string'),
      Timestamp: type('string'),
      Version: type("'2010-06-01'"),
      Signature: type('string'),
      Operation: type("'CancelJob'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
