import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResolveCaseRequestSchema, ResolveCaseResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSupport20130415ResolveCaseRouter = t.router({
  postXAmzTargetAWSSupport20130415ResolveCase: t.procedure
    .input(Schema.toStandardSchemaV1(ResolveCaseRequestSchema))
    .output(Schema.toStandardSchemaV1(ResolveCaseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
