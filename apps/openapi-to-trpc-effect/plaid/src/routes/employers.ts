import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EmployersSearchRequestSchema, EmployersSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const employersRouter = t.router({
  postEmployersSearch: t.procedure
    .input(Schema.toStandardSchemaV1(EmployersSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(EmployersSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
