import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeTapeArchivesOutputSchema, TapeARNsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeTapeArchivesRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeTapeArchives: t.procedure
    .input(
      v.partial(
        v.object({
          Limit: v.string(),
          Marker: v.string(),
          TapeARNs: v.intersect([
            TapeARNsSchema,
            v.pipe(
              v.any(),
              v.description(
                'Specifies one or more unique Amazon Resource Names (ARNs) that represent the virtual tapes you want to describe.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeTapeArchivesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
