import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeTapesOutputSchema, GatewayARNSchema, TapeARNsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeTapesRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeTapes: t.procedure
    .input(
      v.object({
        Limit: v.optional(v.string()),
        Marker: v.optional(v.string()),
        GatewayARN: GatewayARNSchema,
        TapeARNs: v.optional(
          v.intersect([
            TapeARNsSchema,
            v.pipe(
              v.any(),
              v.description(
                'Specifies one or more unique Amazon Resource Names (ARNs) that represent the virtual tapes you want to describe. If this parameter is not specified, Tape gateway returns a description of all virtual tapes associated with the specified gateway.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(DescribeTapesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
