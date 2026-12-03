import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProgramSchema, ProgramsSchema } from '../components'

const t = initTRPC.create()

export const programRouter = t.router({
  getProgramGetOptedInPrograms: t.procedure.output(ProgramsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postProgramOptIn: t.procedure
    .input(v.pipe(ProgramSchema, v.description('Program being opted-in to.')))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProgramOptOut: t.procedure
    .input(v.pipe(ProgramSchema, v.description('Program being opted-out of.')))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
