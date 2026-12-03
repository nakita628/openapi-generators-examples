import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateProjectVersionRequestSchema,
  CreateProjectVersionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceCreateProjectVersionRouter = t.router({
  postXAmzTargetRekognitionServiceCreateProjectVersion: t.procedure
    .input(Schema.toStandardSchemaV1(CreateProjectVersionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateProjectVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
