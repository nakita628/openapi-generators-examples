import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BlankEnumSchema,
  LocationSchema,
  NestedContactSchema,
  NullEnumSchema,
  PaginatedSignatureListSchema,
  SignatureSchema,
  SourceEnumSchema,
} from '../components'

const t = initTRPC.create()

export const signaturesRouter = t.router({
  getSignatures: t.procedure
    .input(
      z.object({
        created_at__date: z.iso.date().exactOptional(),
        created_at__date_or_isnull: z.iso.date().exactOptional(),
        created_at__gt: z.string().exactOptional(),
        created_at__gt_or_isnull: z.string().exactOptional(),
        created_at__gte: z.string().exactOptional(),
        created_at__gte_or_isnull: z.string().exactOptional(),
        created_at__lt: z.string().exactOptional(),
        created_at__lt_or_isnull: z.string().exactOptional(),
        created_at__lte: z.string().exactOptional(),
        created_at__lte_or_isnull: z.string().exactOptional(),
        created_by: z.uuid().exactOptional(),
        created_by__in: z.string().exactOptional(),
        cursor: z.int().exactOptional(),
        filename: z.string().exactOptional(),
        filename__icontains: z.string().exactOptional(),
        filename__iexact: z.string().exactOptional(),
        filename__iregex: z.string().exactOptional(),
        filename__istartswith: z.string().exactOptional(),
        filename__search: z.string().exactOptional(),
        format: z.enum(['json', 'xlsx']).exactOptional(),
        mimetype: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        source: z.enum(['web', 'mobile', 'integration']).exactOptional(),
        task: z.string().exactOptional(),
        updated_at__date: z.iso.date().exactOptional(),
        updated_at__date_or_isnull: z.iso.date().exactOptional(),
        updated_at__gt: z.string().exactOptional(),
        updated_at__gt_or_isnull: z.string().exactOptional(),
        updated_at__gte: z.string().exactOptional(),
        updated_at__gte_or_isnull: z.string().exactOptional(),
        updated_at__lt: z.string().exactOptional(),
        updated_at__lt_or_isnull: z.string().exactOptional(),
        updated_at__lte: z.string().exactOptional(),
        updated_at__lte_or_isnull: z.string().exactOptional(),
      }),
    )
    .output(PaginatedSignatureListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignatures: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        account: z.url().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        created_by: z.url().meta({ readOnly: true }),
        documents: z.array(z.url()).exactOptional(),
        file: z.url().meta({ readOnly: true }),
        file_name: z.string().meta({ readOnly: true }),
        file_upload: z.url().meta({ writeOnly: true }),
        id: z.uuid().meta({ readOnly: true }),
        location: LocationSchema.nullable().exactOptional(),
        mimetype: z.string().meta({ readOnly: true }),
        signer: NestedContactSchema,
        source: z
          .xor([SourceEnumSchema, BlankEnumSchema, NullEnumSchema])
          .nullable()
          .exactOptional(),
        task: z.url(),
        thumbnail: z.url().meta({ readOnly: true }),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
      }),
    )
    .output(SignatureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignaturesBatchDelete: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        account: z.url(),
        signatures: z.array(z.url()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSignaturesId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(SignatureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSignaturesId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
