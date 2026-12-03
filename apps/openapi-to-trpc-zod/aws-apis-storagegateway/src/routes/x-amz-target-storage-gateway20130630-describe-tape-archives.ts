import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeTapeArchivesOutputSchema, TapeARNsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeTapeArchivesRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeTapeArchives: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        TapeARNs: z
          .intersection(
            TapeARNsSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies one or more unique Amazon Resource Names (ARNs) that represent the virtual tapes you want to describe.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeTapeArchivesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
