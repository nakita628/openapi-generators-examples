import * as v from 'valibot'

export const SiteSummaryResponseSchema = v.pipe(
  v.partial(
    v.object({
      abusiveStatus: v.pipe(
        v.picklist(['UNKNOWN', 'PASSING', 'FAILING']),
        v.description("The site's Abusive Experience Report status."),
      ),
      enforcementTime: v.pipe(
        v.string(),
        v.description(
          'The time at which [enforcement](https://support.google.com/webtools/answer/7538608) against the site began or will begin. Not set when the filter_status is OFF.',
        ),
      ),
      filterStatus: v.pipe(
        v.picklist(['UNKNOWN', 'ON', 'OFF', 'PAUSED', 'PENDING']),
        v.description(
          "The site's [enforcement status](https://support.google.com/webtools/answer/7538608).",
        ),
      ),
      lastChangeTime: v.pipe(
        v.string(),
        v.description("The time at which the site's status last changed."),
      ),
      reportUrl: v.pipe(
        v.string(),
        v.description(
          'A link to the full Abusive Experience Report for the site. Not set in ViolatingSitesResponse. Note that you must complete the [Search Console verification process](https://support.google.com/webmasters/answer/9008080) for the site before you can access the full report.',
        ),
      ),
      reviewedSite: v.pipe(
        v.string(),
        v.description('The name of the reviewed site, e.g. `google.com`.'),
      ),
      underReview: v.pipe(
        v.boolean(),
        v.description('Whether the site is currently under review.'),
      ),
    }),
  ),
  v.description('Response message for GetSiteSummary.'),
)

export type SiteSummaryResponseSchema = v.InferOutput<typeof SiteSummaryResponseSchema>

export const ViolatingSitesResponseSchema = v.pipe(
  v.partial(
    v.object({
      violatingSites: v.pipe(
        v.array(SiteSummaryResponseSchema),
        v.description('The list of violating sites.'),
      ),
    }),
  ),
  v.description('Response message for ListViolatingSites.'),
)

export type ViolatingSitesResponseSchema = v.InferOutput<typeof ViolatingSitesResponseSchema>
