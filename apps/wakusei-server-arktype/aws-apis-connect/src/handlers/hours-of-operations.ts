import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      Name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
        .describe('The name of the hours of operation.'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
        .describe('The description of the hours of operation.'),
      TimeZone: type('string').describe('The time zone of the hours of operation.'),
      Config: type(type(HoursOfOperationConfigSchema).array())
        .and(type('0 <= unknown[] <= 100'))
        .describe(
          'Configuration information for the hours of operation: day, start time, and end time.',
        ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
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
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      HoursOfOperationId: type('string'),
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
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      HoursOfOperationId: type('string'),
      'Name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
        .describe('The name of the hours of operation.'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
        .describe('The description of the hours of operation.'),
      'TimeZone?': type('string').describe('The time zone of the hours of operation.'),
      'Config?': type(type(HoursOfOperationConfigSchema).array())
        .and(type('0 <= unknown[] <= 100'))
        .describe('Configuration information of the hours of operation.'),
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
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      HoursOfOperationId: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
