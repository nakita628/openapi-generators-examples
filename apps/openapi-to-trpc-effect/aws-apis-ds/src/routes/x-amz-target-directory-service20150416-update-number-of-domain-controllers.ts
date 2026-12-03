import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateNumberOfDomainControllersRequestSchema,
  UpdateNumberOfDomainControllersResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416UpdateNumberOfDomainControllersRouter = t.router({
  postXAmzTargetDirectoryService20150416UpdateNumberOfDomainControllers: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateNumberOfDomainControllersRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateNumberOfDomainControllersResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
