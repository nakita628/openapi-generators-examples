import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EmployeeSchema, EmployeesSchema } from '../components'

const t = initTRPC.create()

export const EmployeesRouter = t.router({
  getEmployees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          where: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployees: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(EmployeeSchema)))
    .output(Schema.toStandardSchemaV1(EmployeesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployeesEmployeeID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployeesEmployeeID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          body: Schema.Array(EmployeeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
