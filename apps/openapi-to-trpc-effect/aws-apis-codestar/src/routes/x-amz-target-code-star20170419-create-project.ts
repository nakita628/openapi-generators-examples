import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateProjectRequestSchema, CreateProjectResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419CreateProjectRouter = t.router({
  postXAmzTargetCodeStar20170419CreateProject: t.procedure
    .input(Schema.toStandardSchemaV1(CreateProjectRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateProjectResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
