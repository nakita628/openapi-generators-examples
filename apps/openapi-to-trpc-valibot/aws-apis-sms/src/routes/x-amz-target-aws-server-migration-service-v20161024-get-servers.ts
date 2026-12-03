import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetServersResponseSchema, VmServerAddressListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024GetServersRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024GetServers: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          vmServerAddressList: v.intersect([
            VmServerAddressListSchema,
            v.pipe(v.any(), v.description('The server addresses.')),
          ]),
        }),
      ),
    )
    .output(GetServersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
