import { initTRPC, TRPCError } from '@trpc/server'
import {
  UploadEntityDefinitionsRequestSchema,
  UploadEntityDefinitionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceUploadEntityDefinitionsRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceUploadEntityDefinitions: t.procedure
    .input(UploadEntityDefinitionsRequestSchema)
    .output(UploadEntityDefinitionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
