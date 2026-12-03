import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetOrganizationsAccessReportRouter = t.router({
  getActionGetOrganizationsAccessReport: t.procedure
    .input(
      v.object({
        JobId: v.pipe(v.string(), v.codePoints(36)),
        MaxItems: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        Marker: v.optional(
          v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
        ),
        SortKey: v.optional(
          v.picklist([
            'SERVICE_NAMESPACE_ASCENDING',
            'SERVICE_NAMESPACE_DESCENDING',
            'LAST_AUTHENTICATED_TIME_ASCENDING',
            'LAST_AUTHENTICATED_TIME_DESCENDING',
          ]),
        ),
        Action: v.literal('GetOrganizationsAccessReport'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetOrganizationsAccessReport: t.procedure
    .input(
      v.object({
        Action: v.literal('GetOrganizationsAccessReport'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
