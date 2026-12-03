import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CampaignIdSchema,
  DateFilterSchema,
  ListSchema,
  MailTypeSchema,
  MetadataSchema,
  SendDateSchema,
  SnapPackDeletionSchema,
  SnapPackEditableSchema,
  SnapPackIdSchema,
  SnapPackSchema,
  StatusSchema,
} from '../components'

const t = initTRPC.create()

export const snapPacksRouter = t.router({
  getSnapPacksSnapPackId: t.procedure
    .input(z.object({ snap_pack_id: SnapPackIdSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSnapPacksSnapPackId: t.procedure
    .input(z.object({ snap_pack_id: SnapPackIdSchema }))
    .output(SnapPackDeletionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapPacks: t.procedure
    .input(
      z.object({
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        'before/after': z
          .intersection(
            z.object({
              before: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                })
                .exactOptional(),
              after: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                })
                .exactOptional(),
            }),
            z.xor([z.any(), z.any()]),
          )
          .exactOptional(),
        include: z.array(z.string()).exactOptional(),
        date_created: DateFilterSchema.exactOptional(),
        metadata: MetadataSchema.exactOptional(),
        send_date: SendDateSchema.exactOptional(),
        mail_type: MailTypeSchema.exactOptional(),
        sort_by: z
          .intersection(
            z.object({
              date_created: z.enum(['asc', 'desc']).exactOptional(),
              send_date: z.enum(['asc', 'desc']).exactOptional(),
            }),
            z.xor([z.any(), z.any()]),
          )
          .exactOptional(),
        campaign_id: CampaignIdSchema.exactOptional(),
        status: StatusSchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ListSchema,
        z.object({
          data: z.array(SnapPackSchema).meta({ description: 'list of snap_packs' }).exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapPacks: t.procedure
    .input(
      z.object({
        idempotency_key: z
          .string()
          .max(256)
          .meta({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] })
          .exactOptional(),
        body: SnapPackEditableSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
