import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TimeMachineSchema } from '../components'

const t = initTRPC.create()

export const timeMachinesRouter = t.router({
  getTimeMachinesTimeMachineName: t.procedure
    .input(v.object({ 'time-machine-name': v.string() }))
    .output(
      v.pipe(
        v.object({
          time_machine: v.pipe(
            TimeMachineSchema,
            v.description('Resource object representing time_machine\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimeMachinesTimeMachineNameTravelForward: t.procedure
    .input(v.object({ 'time-machine-name': v.string() }))
    .output(
      v.pipe(
        v.object({
          time_machine: v.pipe(
            TimeMachineSchema,
            v.description('Resource object representing time_machine\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimeMachinesTimeMachineNameStartAfresh: t.procedure
    .input(v.object({ 'time-machine-name': v.string() }))
    .output(
      v.pipe(
        v.object({
          time_machine: v.pipe(
            TimeMachineSchema,
            v.description('Resource object representing time_machine\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
