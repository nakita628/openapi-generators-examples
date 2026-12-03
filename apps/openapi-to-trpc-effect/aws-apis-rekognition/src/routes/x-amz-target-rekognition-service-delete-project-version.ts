import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteProjectVersionRequestSchema,
  DeleteProjectVersionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDeleteProjectVersionRouter = t.router({
  postXAmzTargetRekognitionServiceDeleteProjectVersion: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteProjectVersionRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteProjectVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
