import { os } from '@orpc/server'
import * as z from 'zod'

export const getLegalSearch = os
  .route({
    method: 'GET',
    path: '/legal/search/',
    tags: ['legal'],
    description:
      '\nSearch legal documents by document type, or across all document types using keywords, parameter values and ranges.\n',
  })
  .input(
    z.object({
      hits_returned: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      af_report_year: z.string().exactOptional(),
      case_max_open_date: z.iso.date().exactOptional(),
      ao_max_issue_date: z.iso.date().exactOptional(),
      case_statutory_citation: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      case_respondents: z.string().exactOptional(),
      q: z.string().exactOptional(),
      ao_min_issue_date: z.iso.date().exactOptional(),
      af_max_fd_date: z.iso.date().exactOptional(),
      from_hit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      af_fd_fine_amount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      type: z.string().exactOptional(),
      api_key: z.string().default('DEMO_KEY'),
      af_name: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      ao_requestor_type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.union([
                z.literal(1),
                z.literal(2),
                z.literal(3),
                z.literal(4),
                z.literal(5),
                z.literal(6),
                z.literal(7),
                z.literal(8),
                z.literal(9),
                z.literal(10),
                z.literal(11),
                z.literal(12),
                z.literal(13),
                z.literal(14),
                z.literal(15),
                z.literal(16),
              ]),
            ),
          ),
        )
        .exactOptional(),
      ao_statutory_citation: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      ao_entity_name: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      mur_type: z.string().exactOptional(),
      ao_regulatory_citation: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      af_committee_id: z.string().exactOptional(),
      ao_requestor: z.string().exactOptional(),
      case_citation_require_all: z.stringbool().exactOptional(),
      af_min_fd_date: z.iso.date().exactOptional(),
      ao_is_pending: z.stringbool().exactOptional(),
      af_rtb_fine_amount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      case_election_cycles: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      ao_category: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['F', 'V', 'D', 'R', 'W', 'C', 'S'])),
        )
        .exactOptional(),
      ao_citation_require_all: z.stringbool().exactOptional(),
      case_dispositions: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      af_max_rtb_date: z.iso.date().exactOptional(),
      case_min_open_date: z.iso.date().exactOptional(),
      case_max_close_date: z.iso.date().exactOptional(),
      ao_min_request_date: z.iso.date().exactOptional(),
      ao_status: z.string().exactOptional(),
      case_doc_category_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['1', '2', '3', '4', '5', '6'])),
        )
        .exactOptional(),
      af_min_rtb_date: z.iso.date().exactOptional(),
      ao_name: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      case_regulatory_citation: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      ao_no: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      case_min_close_date: z.iso.date().exactOptional(),
      sort: z.string().exactOptional(),
      ao_max_request_date: z.iso.date().exactOptional(),
      case_no: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
