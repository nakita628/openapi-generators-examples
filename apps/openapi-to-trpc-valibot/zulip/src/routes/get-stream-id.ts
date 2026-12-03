import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { JsonSuccessBaseSchema } from '../components'

const t = initTRPC.create()

export const getStreamIdRouter = t.router({
  getGetStreamId: t.procedure
    .input(v.object({ stream: v.string() }))
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              stream_id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The ID of the given channel.\n'),
              ),
            }),
          ),
          v.metadata({ examples: [{ msg: '', result: 'success', stream_id: 15 }] }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
