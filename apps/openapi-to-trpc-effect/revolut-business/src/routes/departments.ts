import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { DepartmentSchema, PageTokenSchema } from '../components'

const t = initTRPC.create()

export const departmentsRouter = t.router({
  getDepartments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          page_token: Schema.optionalKey(PageTokenSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          departments: Schema.Array(DepartmentSchema),
          next_page_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Token to fetch the next page.\n\nOmitted when there are no more results.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDepartments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'The name of the department.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The ID of the created department.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDepartmentsDepartmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          department_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DepartmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDepartmentsDepartmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          department_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDepartmentsDepartmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          department_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c'],
          }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'The new name for the department.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
