import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ serviceId: z.string() }))
    .output(z.array(TestResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestsServiceServiceIdCount: t.procedure
    .input(z.object({ serviceId: z.string() }))
    .output(CounterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(TestResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestsIdMessagesTestCaseId: t.procedure
    .input(z.object({ id: z.string(), testCaseId: z.string() }))
    .output(z.array(RequestResponsePairSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTestsIdTestCaseResult: t.procedure
    .input(
      z.object({
        id: z.string(),
        operationName: z
          .string()
          .meta({ description: 'Name of related operation for this TestCase' }),
      }),
    )
    .output(TestCaseResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestsIdEventsTestCaseId: t.procedure
    .input(z.object({ id: z.string(), testCaseId: z.string() }))
    .output(z.array(UnidirectionalEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
