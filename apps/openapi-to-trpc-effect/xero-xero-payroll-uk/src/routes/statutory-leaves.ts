import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  EmployeeStatutoryLeavesSummariesSchema,
  EmployeeStatutorySickLeaveObjectSchema,
  EmployeeStatutorySickLeaveSchema,
} from '../components'

const t = initTRPC.create()

export const StatutoryLeavesRouter = t.router({
  getStatutoryLeavesSummaryEmployeeID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          activeOnly: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeStatutoryLeavesSummariesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStatutoryLeavesSick: t.procedure
    .input(Schema.toStandardSchemaV1(EmployeeStatutorySickLeaveSchema))
    .output(Schema.toStandardSchemaV1(EmployeeStatutorySickLeaveObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatutoryLeavesSickStatutorySickLeaveID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StatutorySickLeaveID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeStatutorySickLeaveObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
