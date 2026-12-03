import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BlankEnumSchema,
  NullEnumSchema,
  PaginatedS3FileUploadListSchema,
  S3FileUploadSchema,
  SourceEnumSchema,
} from '../components'

const t = initTRPC.create()

export const fileUploadsRouter = t.router({
  getFileUploads: t.procedure
    .input(
      v.partial(
        v.object({
          created_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          created_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          created_at__gt: v.string(),
          created_at__gt_or_isnull: v.string(),
          created_at__gte: v.string(),
          created_at__gte_or_isnull: v.string(),
          created_at__lt: v.string(),
          created_at__lt_or_isnull: v.string(),
          created_at__lte: v.string(),
          created_at__lte_or_isnull: v.string(),
          created_by: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          created_by__in: v.string(),
          cursor: v.pipe(v.number(), v.integer()),
          filename: v.string(),
          filename__icontains: v.string(),
          filename__iexact: v.string(),
          filename__iregex: v.string(),
          filename__istartswith: v.string(),
          filename__search: v.string(),
          format: v.picklist(['json', 'xlsx']),
          ordering: v.string(),
          page_size: v.pipe(v.number(), v.integer()),
          source: v.picklist(['web', 'mobile', 'integration']),
          updated_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          updated_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          updated_at__gt: v.string(),
          updated_at__gt_or_isnull: v.string(),
          updated_at__gte: v.string(),
          updated_at__gte_or_isnull: v.string(),
          updated_at__lt: v.string(),
          updated_at__lt_or_isnull: v.string(),
          updated_at__lte: v.string(),
          updated_at__lte_or_isnull: v.string(),
        }),
      ),
    )
    .output(PaginatedS3FileUploadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileUploads: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        created_by: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        file: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        file_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.metadata({ writeOnly: true }),
        ),
        file_type: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.metadata({ writeOnly: true }),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        s3_signature: v.pipe(
          v.nullable(v.record(v.string(), v.any())),
          v.metadata({ readOnly: true }),
        ),
        source: v.optional(
          v.nullable(v.union([SourceEnumSchema, BlankEnumSchema, NullEnumSchema])),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    )
    .output(S3FileUploadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileUploadsId: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(S3FileUploadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
