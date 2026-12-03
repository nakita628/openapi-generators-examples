import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateDetectorVersionRequestSchema,
  CreateDetectorVersionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeCreateDetectorVersionRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeCreateDetectorVersion: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDetectorVersionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDetectorVersionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
