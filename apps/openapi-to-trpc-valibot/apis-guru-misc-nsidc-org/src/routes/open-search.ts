import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const OpenSearchRouter = t.router({
  getOpenSearch: t.procedure
    .input(
      v.object({
        searchTerms: v.optional(v.string()),
        count: v.optional(v.pipe(v.number(), v.integer()), 25),
        startIndex: v.optional(v.pipe(v.number(), v.integer()), 1),
        spatial: v.optional(v.string(), '-180.0,-90.0,180.0,90.0'),
        sortKeys: v.optional(
          v.picklist([
            'score,,desc',
            'spatial_area,,asc',
            'spatial_area,,desc',
            'temporal_duration,,asc',
            'temporal_duration,,desc',
            'updated,,desc',
          ]),
          'score,,desc',
        ),
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        facetFilters: v.optional(v.string()),
        source: v.optional(v.picklist(['NSIDC', 'ADE']), 'NSIDC'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
