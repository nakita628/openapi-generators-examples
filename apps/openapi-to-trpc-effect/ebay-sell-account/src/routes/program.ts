import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ProgramSchema, ProgramsSchema } from '../components'

const t = initTRPC.create()

export const programRouter = t.router({
  getProgramGetOptedInPrograms: t.procedure
    .output(Schema.toStandardSchemaV1(ProgramsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProgramOptIn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        ProgramSchema.annotate({ description: 'Program being opted-in to.' }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProgramOptOut: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        ProgramSchema.annotate({ description: 'Program being opted-out of.' }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
