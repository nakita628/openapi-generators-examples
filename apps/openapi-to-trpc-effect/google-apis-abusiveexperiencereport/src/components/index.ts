import { Schema } from 'effect'

export const SiteSummaryResponseSchema = Schema.Struct({
  abusiveStatus: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'PASSING', 'FAILING']).annotate({
      description: "The site's Abusive Experience Report status.",
    }),
  ),
  enforcementTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time at which [enforcement](https://support.google.com/webtools/answer/7538608) against the site began or will begin. Not set when the filter_status is OFF.',
    }),
  ),
  filterStatus: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'ON', 'OFF', 'PAUSED', 'PENDING']).annotate({
      description:
        "The site's [enforcement status](https://support.google.com/webtools/answer/7538608).",
    }),
  ),
  lastChangeTime: Schema.optionalKey(
    Schema.String.annotate({ description: "The time at which the site's status last changed." }),
  ),
  reportUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A link to the full Abusive Experience Report for the site. Not set in ViolatingSitesResponse. Note that you must complete the [Search Console verification process](https://support.google.com/webmasters/answer/9008080) for the site before you can access the full report.',
    }),
  ),
  reviewedSite: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the reviewed site, e.g. `google.com`.' }),
  ),
  underReview: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the site is currently under review.' }),
  ),
}).annotate({ description: 'Response message for GetSiteSummary.' })

export type SiteSummaryResponseSchema = Schema.Schema.Type<typeof SiteSummaryResponseSchema>

export const ViolatingSitesResponseSchema = Schema.Struct({
  violatingSites: Schema.optionalKey(
    Schema.Array(SiteSummaryResponseSchema).annotate({
      description: 'The list of violating sites.',
    }),
  ),
}).annotate({ description: 'Response message for ListViolatingSites.' })

export type ViolatingSitesResponseSchema = Schema.Schema.Type<typeof ViolatingSitesResponseSchema>
