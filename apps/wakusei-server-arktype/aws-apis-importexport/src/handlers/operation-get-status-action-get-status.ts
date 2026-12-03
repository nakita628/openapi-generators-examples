import { os } from '@orpc/server'
import { type } from 'arktype'

export const getOperationGetStatusActionGetStatus = os
  .route({
    method: 'GET',
    path: '/#Operation=GetStatus&Action=GetStatus',
    description:
      'This operation returns information about a job, including where the job is in the processing pipeline, the status of the results, and the signature value associated with the job. You can only return information about jobs you own.',
    successDescription: 'Success',
  })
  .input(
    type({
      AWSAccessKeyId: type('string'),
      Action: type("'GetStatus'"),
      SignatureMethod: type('string'),
      SignatureVersion: type('string'),
      Timestamp: type('string'),
      Version: type("'2010-06-01'"),
      Signature: type('string'),
      JobId: type('string').describe('A unique identifier which refers to a particular job.'),
      'APIVersion?': type('string').describe('Specifies the version of the client tool.'),
      Operation: type("'GetStatus'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOperationGetStatusActionGetStatus = os
  .route({
    method: 'POST',
    path: '/#Operation=GetStatus&Action=GetStatus',
    description:
      'This operation returns information about a job, including where the job is in the processing pipeline, the status of the results, and the signature value associated with the job. You can only return information about jobs you own.',
    successDescription: 'Success',
  })
  .input(
    type({
      AWSAccessKeyId: type('string'),
      Action: type("'GetStatus'"),
      SignatureMethod: type('string'),
      SignatureVersion: type('string'),
      Timestamp: type('string'),
      Version: type("'2010-06-01'"),
      Signature: type('string'),
      Operation: type("'GetStatus'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
