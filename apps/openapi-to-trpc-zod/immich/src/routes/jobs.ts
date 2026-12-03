import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  JobCreateDtoSchema,
  QueueCommandSchema,
  QueueNameSchema,
  QueueResponseLegacyDtoSchema,
  QueuesResponseLegacyDtoSchema,
} from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobs: t.procedure.output(QueuesResponseLegacyDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postJobs: t.procedure.input(JobCreateDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putJobsName: t.procedure
    .input(
      z.object({
        name: QueueNameSchema,
        command: QueueCommandSchema,
        force: z
          .boolean()
          .meta({ description: 'Force the command execution (if applicable)' })
          .exactOptional(),
      }),
    )
    .output(QueueResponseLegacyDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
