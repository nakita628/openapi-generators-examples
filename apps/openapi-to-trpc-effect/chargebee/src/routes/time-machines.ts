import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TimeMachineSchema } from '../components'

const t = initTRPC.create()

export const timeMachinesRouter = t.router({
  getTimeMachinesTimeMachineName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'time-machine-name': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          time_machine: TimeMachineSchema.annotate({
            description: 'Resource object representing time_machine\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimeMachinesTimeMachineNameTravelForward: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'time-machine-name': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          time_machine: TimeMachineSchema.annotate({
            description: 'Resource object representing time_machine\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimeMachinesTimeMachineNameStartAfresh: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'time-machine-name': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          time_machine: TimeMachineSchema.annotate({
            description: 'Resource object representing time_machine\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
