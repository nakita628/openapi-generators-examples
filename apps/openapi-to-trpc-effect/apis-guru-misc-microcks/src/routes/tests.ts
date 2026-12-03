import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(TestRequestSchema))
    .output(Schema.toStandardSchemaV1(TestResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestsServiceServiceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(TestResultSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestsServiceServiceIdCount: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })))
    .output(Schema.toStandardSchemaV1(CounterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TestResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestsIdEventsTestCaseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, testCaseId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UnidirectionalEventSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestsIdMessagesTestCaseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, testCaseId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RequestResponsePairSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTestsIdTestCaseResult: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          operationName: Schema.String.annotate({
            description: 'Name of related operation for this TestCase',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TestCaseResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
