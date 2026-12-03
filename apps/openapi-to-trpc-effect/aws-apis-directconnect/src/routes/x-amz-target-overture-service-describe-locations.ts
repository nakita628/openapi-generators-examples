import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LocationsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeLocationsRouter = t.router({
  postXAmzTargetOvertureServiceDescribeLocations: t.procedure
    .output(Schema.toStandardSchemaV1(LocationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
