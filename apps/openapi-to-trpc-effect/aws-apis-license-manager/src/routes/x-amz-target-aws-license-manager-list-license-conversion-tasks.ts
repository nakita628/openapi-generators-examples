import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListLicenseConversionTasksRequestSchema,
  ListLicenseConversionTasksResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerListLicenseConversionTasksRouter = t.router({
  postXAmzTargetAWSLicenseManagerListLicenseConversionTasks: t.procedure
    .input(Schema.toStandardSchemaV1(ListLicenseConversionTasksRequestSchema))
    .output(Schema.toStandardSchemaV1(ListLicenseConversionTasksResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
