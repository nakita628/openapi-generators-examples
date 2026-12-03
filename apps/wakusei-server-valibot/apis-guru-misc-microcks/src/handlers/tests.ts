import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ serviceId: v.string() }))
  .output(v.array(TestResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestsServiceServiceIdCount = os
  .route({
    method: 'GET',
    path: '/tests/service/{serviceId}/count',
    tags: ['test'],
    summary: 'Get the TestResults for Service counter',
    successDescription: 'Number of TestResults for this Service in datastore',
  })
  .input(v.object({ serviceId: v.string() }))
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
  .input(v.object({ id: v.string() }))
  .output(TestResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestsIdEventsTestCaseId = os
  .route({
    method: 'GET',
    path: '/tests/{id}/events/{testCaseId}',
    tags: ['test'],
    summary: 'Get events for TestCase',
    successDescription: 'List of event messages for this TestCase',
  })
  .input(v.object({ id: v.string(), testCaseId: v.string() }))
  .output(v.array(UnidirectionalEventSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestsIdMessagesTestCaseId = os
  .route({
    method: 'GET',
    path: '/tests/{id}/messages/{testCaseId}',
    tags: ['test'],
    summary: 'Get messages for TestCase',
    successDescription: 'List of request and response messages for this TestCase',
  })
  .input(v.object({ id: v.string(), testCaseId: v.string() }))
  .output(v.array(RequestResponsePairSchema))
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
    v.object({
      id: v.string(),
      operationName: v.pipe(
        v.string(),
        v.description('Name of related operation for this TestCase'),
      ),
    }),
  )
  .output(TestCaseResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
