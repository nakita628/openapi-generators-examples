import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CounterSchema,
  RequestResponsePairSchema,
  TestCaseResultSchema,
  TestRequestSchema,
  TestResultSchema,
  UnidirectionalEventSchema,
} from '../components'

export const postTests = os
  .route({
    method: 'POST',
    path: '/tests',
    tags: ['test'],
    summary: 'Create a new Test',
    successStatus: 201,
    successDescription: 'Created TestResult (empty shell cause tests are executed asynchronously)',
  })
  .input(TestRequestSchema)
  .output(TestResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestsServiceServiceId = os
  .route({
    method: 'GET',
    path: '/tests/service/{serviceId}',
    tags: ['test'],
    summary: 'Get TestResults by Service',
    successDescription: 'List of TestResults for the Service having the requested id',
  })
  .input(type({ serviceId: type('string') }))
  .output(type(TestResultSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestsServiceServiceIdCount = os
  .route({
    method: 'GET',
    path: '/tests/service/{serviceId}/count',
    tags: ['test'],
    summary: 'Get the TestResults for Service counter',
    successDescription: 'Number of TestResults for this Service in datastore',
  })
  .input(type({ serviceId: type('string') }))
  .output(CounterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestsId = os
  .route({
    method: 'GET',
    path: '/tests/{id}',
    tags: ['test'],
    summary: 'Get TestResult',
    successDescription: 'Requested TestResult',
  })
  .input(type({ id: type('string') }))
  .output(TestResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestsIdMessagesTestCaseId = os
  .route({
    method: 'GET',
    path: '/tests/{id}/messages/{testCaseId}',
    tags: ['test'],
    summary: 'Get messages for TestCase',
    successDescription: 'List of request and response messages for this TestCase',
  })
  .input(type({ id: type('string'), testCaseId: type('string') }))
  .output(type(RequestResponsePairSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTestsIdTestCaseResult = os
  .route({
    method: 'POST',
    path: '/tests/{id}/testCaseResult',
    tags: ['test'],
    summary: 'Report and create a new TestCaseResult',
    description: 'Report a TestCaseResult (typically used by a Test runner)',
    successDescription: 'TestCaseResult is reported',
  })
  .input(
    type({
      id: type('string'),
      operationName: type('string').describe('Name of related operation for this TestCase'),
    }),
  )
  .output(TestCaseResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestsIdEventsTestCaseId = os
  .route({
    method: 'GET',
    path: '/tests/{id}/events/{testCaseId}',
    tags: ['test'],
    summary: 'Get events for TestCase',
    successDescription: 'List of event messages for this TestCase',
  })
  .input(type({ id: type('string'), testCaseId: type('string') }))
  .output(type(UnidirectionalEventSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
