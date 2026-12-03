import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListOrganizationServiceAccessStatusResponseSchema,
  StartOrganizationServiceAccessUpdateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  getOrganizationsServiceAccess: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          nextToken: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(2048),
          ),
        }),
      ),
    )
    .output(ListOrganizationServiceAccessStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsServiceAccess: t.procedure
    .input(
      v.object({
        Action: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(50)),
          v.description(
            'The action to take for the update request. This can be either <code>ENABLE</code> or <code>DISABLE</code>.',
          ),
        ),
      }),
    )
    .output(StartOrganizationServiceAccessUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
