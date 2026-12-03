import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const segmentsRouter = t.router({
  getSegmentsAccounts: t.procedure
    .output(
      v.intersect([
        v.pipe(
          v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
          v.description(
            'The basic response containing the unique ID of the request and the response status',
          ),
        ),
        v.object({
          data: v.array(
            v.pipe(
              v.object({ id: v.string(), name: v.string() }),
              v.description('Segment details'),
            ),
          ),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSegmentsUsers: t.procedure
    .output(
      v.intersect([
        v.pipe(
          v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
          v.description(
            'The basic response containing the unique ID of the request and the response status',
          ),
        ),
        v.object({
          data: v.array(
            v.pipe(
              v.object({ id: v.string(), name: v.string() }),
              v.description('Segment details'),
            ),
          ),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
