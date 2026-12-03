import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ControlMappingSourceSchema,
  CreateControlMappingSourceSchema,
  CreateControlResponseSchema,
  DeleteControlResponseSchema,
  GetControlResponseSchema,
  TagValueSchema,
  UpdateControlResponseSchema,
} from '../components'

const t = initTRPC.create()

export const controlsRouter = t.router({
  postControls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.isPattern(/^[^\\]*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 300, {
              expected: 'a string of at most 300 characters',
            }),
          ).annotate({ description: ' The name of the control. ' }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\w\W\s\S]*$/),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ description: ' The description of the control. ' }),
          ),
          testingInformation: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\w\W\s\S]*$/),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description: ' The steps to follow to determine if the control is satisfied. ',
            }),
          ),
          actionPlanTitle: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\w\W\s\S]*$/),
              Schema.makeFilter((input) => [...input].length <= 300, {
                expected: 'a string of at most 300 characters',
              }),
            ).annotate({
              description: ' The title of the action plan for remediating the control. ',
            }),
          ),
          actionPlanInstructions: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\w\W\s\S]*$/),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description: " The recommended actions to carry out if the control isn't fulfilled. ",
            }),
          ),
          controlMappingSources: Schema.Array(CreateControlMappingSourceSchema)
            .check(Schema.isMinLength(1))
            .annotate({ description: ' The data mapping sources for the control. ' }),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description: ' The tags that are associated with the control. ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateControlResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getControlsControlId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          controlId: Schema.String.check(
            Schema.isPattern(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetControlResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putControlsControlId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          controlId: Schema.String.check(
            Schema.isPattern(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
          name: Schema.String.check(
            Schema.isPattern(/^[^\\]*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 300, {
              expected: 'a string of at most 300 characters',
            }),
          ).annotate({ description: ' The name of the updated control. ' }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\w\W\s\S]*$/),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ description: ' The optional description of the control. ' }),
          ),
          testingInformation: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\w\W\s\S]*$/),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description: ' The steps that you should follow to determine if the control is met. ',
            }),
          ),
          actionPlanTitle: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\w\W\s\S]*$/),
              Schema.makeFilter((input) => [...input].length <= 300, {
                expected: 'a string of at most 300 characters',
              }),
            ).annotate({
              description: ' The title of the action plan for remediating the control. ',
            }),
          ),
          actionPlanInstructions: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\w\W\s\S]*$/),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description: " The recommended actions to carry out if the control isn't fulfilled. ",
            }),
          ),
          controlMappingSources: Schema.Array(ControlMappingSourceSchema)
            .check(Schema.isMinLength(1))
            .annotate({ description: ' The data mapping sources for the control. ' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateControlResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteControlsControlId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          controlId: Schema.String.check(
            Schema.isPattern(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteControlResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
