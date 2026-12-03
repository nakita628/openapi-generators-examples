import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EnumExternalEndpointTypesSchema } from '../components'

const t = initTRPC.create()

export const dbaasExternalEndpointTypesRouter = t.router({
  getDbaasExternalEndpointTypes: t.procedure
    .output(
      z.object({
        'endpoint-types': z
          .array(
            z.object({
              type: EnumExternalEndpointTypesSchema.exactOptional(),
              'service-types': z.array(z.string()).exactOptional(),
              title: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
