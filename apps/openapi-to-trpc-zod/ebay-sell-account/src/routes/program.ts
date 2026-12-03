import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProgramSchema, ProgramsSchema } from '../components'

const t = initTRPC.create()

export const programRouter = t.router({
  getProgramGetOptedInPrograms: t.procedure.output(ProgramsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postProgramOptIn: t.procedure
    .input(ProgramSchema.meta({ description: 'Program being opted-in to.' }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProgramOptOut: t.procedure
    .input(ProgramSchema.meta({ description: 'Program being opted-out of.' }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
