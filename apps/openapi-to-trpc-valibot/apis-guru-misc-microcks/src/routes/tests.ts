import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CounterSchema,
  RequestResponsePairSchema,
  TestCaseResultSchema,
  TestRequestSchema,
  TestResultSchema,
  UnidirectionalEventSchema,
} from '../components'

const t = initTRPC.create()

export const testsRouter = t.router({
  postTests: t.procedure
    .input(TestRequestSchema)
    .output(TestResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestsServiceServiceId: t.procedure
    .input(v.object({ serviceId: v.string() }))
    .output(v.array(TestResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestsServiceServiceIdCount: t.procedure
    .input(v.object({ serviceId: v.string() }))
    .output(CounterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TestResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestsIdEventsTestCaseId: t.procedure
    .input(v.object({ id: v.string(), testCaseId: v.string() }))
    .output(v.array(UnidirectionalEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestsIdMessagesTestCaseId: t.procedure
    .input(v.object({ id: v.string(), testCaseId: v.string() }))
    .output(v.array(RequestResponsePairSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTestsIdTestCaseResult: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
