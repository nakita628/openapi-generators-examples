import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GatewayARNSchema, ListFileSharesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ListFileSharesRouter = t.router({
  postXAmzTargetStorageGateway20130630ListFileShares: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        GatewayARN: z
          .intersection(
            GatewayARNSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Resource Name (ARN) of the gateway whose file shares you want to list. If this field is not present, all file shares under your account are listed.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListFileSharesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
