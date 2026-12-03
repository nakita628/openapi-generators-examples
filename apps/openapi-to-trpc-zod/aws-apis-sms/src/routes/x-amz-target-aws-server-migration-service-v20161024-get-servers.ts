import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetServersResponseSchema, VmServerAddressListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024GetServersRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024GetServers: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        vmServerAddressList: z
          .intersection(
            VmServerAddressListSchema,
            z.any().meta({ description: 'The server addresses.' }),
          )
          .exactOptional(),
      }),
    )
    .output(GetServersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
