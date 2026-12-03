import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UploadEntityDefinitionsRequestSchema,
  UploadEntityDefinitionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceUploadEntityDefinitionsRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceUploadEntityDefinitions: t.procedure
    .input(Schema.toStandardSchemaV1(UploadEntityDefinitionsRequestSchema))
    .output(Schema.toStandardSchemaV1(UploadEntityDefinitionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
