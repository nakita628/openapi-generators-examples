import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  ContactsDTOSchema,
  CustomFieldDTOSchema,
  CustomFieldsDTOSchema,
  InstructionsDTOSchema,
  ProjectDatesDTOSchema,
  StringDTOSchema,
  TaskFilesDTOSchema,
  TaskProgressDTOSchema,
  TimeDTOSchema,
} from '../components'

const t = initTRPC.create()

export const tasksRouter = t.router({
  deleteTasksTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          taskId: Schema.String,
          removeFilesFromDisc: Schema.optionalKey(Schema.Boolean),
          removeExternalProjects: Schema.optionalKey(Schema.Boolean),
          forceJobsRemoval: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksTaskIdClientTaskPONumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ taskId: Schema.String, value: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StringDTOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIdContacts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ContactsDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksTaskIdContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          taskId: Schema.String,
          additionalIds: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).check(Schema.isUnique()),
          ),
          primaryId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          sendBackToId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactsDTOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIdCustomFields: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String })))
    .output(Schema.toStandardSchemaV1(CustomFieldsDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksTaskIdCustomFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          taskId: Schema.String,
          customFields: Schema.optionalKey(Schema.Array(CustomFieldDTOSchema)),
          empty: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomFieldsDTOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIdDates: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectDatesDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksTaskIdDates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          taskId: Schema.String,
          actualDeliveryDate: Schema.optionalKey(TimeDTOSchema),
          actualStartDate: Schema.optionalKey(TimeDTOSchema),
          deadline: Schema.optionalKey(TimeDTOSchema),
          startDate: Schema.optionalKey(TimeDTOSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectDatesDTOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIdFiles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TaskFilesDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskIdFilesInput: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          taskId: Schema.String,
          content: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          token: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIdInstructions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String })))
    .output(Schema.toStandardSchemaV1(InstructionsDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksTaskIdInstructions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          taskId: Schema.String,
          forProvider: Schema.optionalKey(Schema.String),
          fromCustomer: Schema.optionalKey(Schema.String),
          internal: Schema.optionalKey(Schema.String),
          notes: Schema.optionalKey(Schema.String),
          paymentNoteForCustomer: Schema.optionalKey(Schema.String),
          paymentNoteForVendor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InstructionsDTOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksTaskIdName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ taskId: Schema.String, value: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StringDTOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIdProgress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TaskProgressDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskIdStart: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
