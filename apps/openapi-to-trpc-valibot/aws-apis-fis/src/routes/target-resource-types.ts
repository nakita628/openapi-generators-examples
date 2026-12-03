import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetTargetResourceTypeResponseSchema,
  ListTargetResourceTypesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const targetResourceTypesRouter = t.router({
  getTargetResourceTypesResourceType: t.procedure
    .input(v.object({ resourceType: v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(128)) }))
    .output(GetTargetResourceTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetResourceTypes: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          nextToken: v.pipe(
            v.string(),
            v.regex(/[\S]+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
        }),
      ),
    )
    .output(ListTargetResourceTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
