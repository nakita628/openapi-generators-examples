import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TimeMachineSchema } from '../components'

const t = initTRPC.create()

export const timeMachinesRouter = t.router({
  getTimeMachinesTimeMachineName: t.procedure
    .input(z.object({ 'time-machine-name': z.string() }))
    .output(
      z
        .object({
          time_machine: TimeMachineSchema.meta({
            description: 'Resource object representing time_machine\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimeMachinesTimeMachineNameTravelForward: t.procedure
    .input(z.object({ 'time-machine-name': z.string() }))
    .output(
      z
        .object({
          time_machine: TimeMachineSchema.meta({
            description: 'Resource object representing time_machine\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimeMachinesTimeMachineNameStartAfresh: t.procedure
    .input(z.object({ 'time-machine-name': z.string() }))
    .output(
      z
        .object({
          time_machine: TimeMachineSchema.meta({
            description: 'Resource object representing time_machine\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
