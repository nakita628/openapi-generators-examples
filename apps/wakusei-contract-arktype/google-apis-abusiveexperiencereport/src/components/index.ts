import { type } from 'arktype'

export const SiteSummaryResponseSchema = type({
  'abusiveStatus?': type("'UNKNOWN' | 'PASSING' | 'FAILING'").describe(
    "The site's Abusive Experience Report status.",
  ),
  'enforcementTime?': type('string').describe(
    'The time at which [enforcement](https://support.google.com/webtools/answer/7538608) against the site began or will begin. Not set when the filter_status is OFF.',
  ),
  'filterStatus?': type("'UNKNOWN' | 'ON' | 'OFF' | 'PAUSED' | 'PENDING'").describe(
    "The site's [enforcement status](https://support.google.com/webtools/answer/7538608).",
  ),
  'lastChangeTime?': type('string').describe("The time at which the site's status last changed."),
  'reportUrl?': type('string').describe(
    'A link to the full Abusive Experience Report for the site. Not set in ViolatingSitesResponse. Note that you must complete the [Search Console verification process](https://support.google.com/webmasters/answer/9008080) for the site before you can access the full report.',
  ),
  'reviewedSite?': type('string').describe('The name of the reviewed site, e.g. `google.com`.'),
  'underReview?': type('boolean').describe('Whether the site is currently under review.'),
}).describe('Response message for GetSiteSummary.')

export type SiteSummaryResponseSchema = typeof SiteSummaryResponseSchema.infer

export const ViolatingSitesResponseSchema = type({
  'violatingSites?': type(SiteSummaryResponseSchema)
    .array()
    .describe('The list of violating sites.'),
}).describe('Response message for ListViolatingSites.')

export type ViolatingSitesResponseSchema = typeof ViolatingSitesResponseSchema.infer
