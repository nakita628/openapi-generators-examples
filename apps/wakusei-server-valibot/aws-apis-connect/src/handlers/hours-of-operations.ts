import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateHoursOfOperationResponseSchema,
  DescribeHoursOfOperationResponseSchema,
  HoursOfOperationConfigSchema,
  TagValueSchema,
} from '../components'

export const putHoursOfOperationsInstanceId = os
  .route({
    method: 'PUT',
    path: '/hours-of-operations/{InstanceId}',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Creates hours of operation. </p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      Name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(127)),
        v.description('The name of the hours of operation.'),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
          v.description('The description of the hours of operation.'),
        ),
      ),
      TimeZone: v.pipe(v.string(), v.description('The time zone of the hours of operation.')),
      Config: v.pipe(
        v.pipe(v.array(HoursOfOperationConfigSchema), v.minLength(0), v.maxLength(100)),
        v.description(
          'Configuration information for the hours of operation: day, start time, and end time.',
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          ),
        ),
      ),
    }),
  )
  .output(CreateHoursOfOperationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHoursOfOperationsInstanceIdHoursOfOperationId = os
  .route({
    method: 'GET',
    path: '/hours-of-operations/{InstanceId}/{HoursOfOperationId}',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Describes the hours of operation.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      HoursOfOperationId: v.string(),
    }),
  )
  .output(DescribeHoursOfOperationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHoursOfOperationsInstanceIdHoursOfOperationId = os
  .route({
    method: 'POST',
    path: '/hours-of-operations/{InstanceId}/{HoursOfOperationId}',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates the hours of operation.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      HoursOfOperationId: v.string(),
      Name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description('The name of the hours of operation.'),
        ),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250)),
          v.description('The description of the hours of operation.'),
        ),
      ),
      TimeZone: v.optional(
        v.pipe(v.string(), v.description('The time zone of the hours of operation.')),
      ),
      Config: v.optional(
        v.pipe(
          v.pipe(v.array(HoursOfOperationConfigSchema), v.minLength(0), v.maxLength(100)),
          v.description('Configuration information of the hours of operation.'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteHoursOfOperationsInstanceIdHoursOfOperationId = os
  .route({
    method: 'DELETE',
    path: '/hours-of-operations/{InstanceId}/{HoursOfOperationId}',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Deletes an hours of operation.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      HoursOfOperationId: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
