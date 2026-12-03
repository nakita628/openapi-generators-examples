import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteDetectorVersionRequestSchema,
  DeleteDetectorVersionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDeleteDetectorVersionRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDeleteDetectorVersion: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDetectorVersionRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteDetectorVersionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
