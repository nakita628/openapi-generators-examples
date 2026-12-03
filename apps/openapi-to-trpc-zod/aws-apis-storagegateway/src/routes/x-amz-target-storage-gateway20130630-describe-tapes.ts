import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeTapesOutputSchema, GatewayARNSchema, TapeARNsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeTapesRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeTapes: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        GatewayARN: GatewayARNSchema,
        TapeARNs: z
          .intersection(
            TapeARNsSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies one or more unique Amazon Resource Names (ARNs) that represent the virtual tapes you want to describe. If this parameter is not specified, Tape gateway returns a description of all virtual tapes associated with the specified gateway.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeTapesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
