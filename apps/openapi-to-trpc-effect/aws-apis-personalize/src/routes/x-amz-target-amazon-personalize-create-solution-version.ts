import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateSolutionVersionRequestSchema,
  CreateSolutionVersionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeCreateSolutionVersionRouter = t.router({
  postXAmzTargetAmazonPersonalizeCreateSolutionVersion: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSolutionVersionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateSolutionVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
