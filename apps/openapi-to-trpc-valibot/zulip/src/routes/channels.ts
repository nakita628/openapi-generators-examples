import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { JsonSuccessBaseSchema } from '../components'

const t = initTRPC.create()

export const channelsRouter = t.router({
  postChannelsCreate: t.procedure
    .output(
      v.pipe(
        v.intersect([
          JsonSuccessBaseSchema,
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The ID of the newly created channel.'),
              ),
            }),
          ),
        ]),
        v.metadata({ examples: [{ result: 'success', msg: '', id: 50 }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
