import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      InstanceId: z.string().min(1).max(100),
      Name: z.string().min(1).max(127).meta({ description: 'The name of the hours of operation.' }),
      Description: z
        .string()
        .min(1)
        .max(250)
        .meta({ description: 'The description of the hours of operation.' })
        .exactOptional(),
      TimeZone: z.string().meta({ description: 'The time zone of the hours of operation.' }),
      Config: z
        .array(HoursOfOperationConfigSchema)
        .min(0)
        .max(100)
        .meta({
          description:
            'Configuration information for the hours of operation: day, start time, and end time.',
        }),
      Tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        })
        .exactOptional(),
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
  .input(z.object({ InstanceId: z.string().min(1).max(100), HoursOfOperationId: z.string() }))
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
    z.object({
      InstanceId: z.string().min(1).max(100),
      HoursOfOperationId: z.string(),
      Name: z
        .string()
        .min(1)
        .max(127)
        .meta({ description: 'The name of the hours of operation.' })
        .exactOptional(),
      Description: z
        .string()
        .min(0)
        .max(250)
        .meta({ description: 'The description of the hours of operation.' })
        .exactOptional(),
      TimeZone: z
        .string()
        .meta({ description: 'The time zone of the hours of operation.' })
        .exactOptional(),
      Config: z
        .array(HoursOfOperationConfigSchema)
        .min(0)
        .max(100)
        .meta({ description: 'Configuration information of the hours of operation.' })
        .exactOptional(),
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
  .input(z.object({ InstanceId: z.string().min(1).max(100), HoursOfOperationId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
