import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CampaignIdSchema,
  DateFilterSchema,
  ListSchema,
  MailTypeSchema,
  MetadataSchema,
  SelfMailerDeletionSchema,
  SelfMailerEditableSchema,
  SelfMailerSchema,
  SelfMailerSizeSchema,
  SendDateSchema,
  SfmIdSchema,
  StatusSchema,
} from '../components'

const t = initTRPC.create()

export const selfMailersRouter = t.router({
  getSelfMailersSfmId: t.procedure.input(z.object({ sfm_id: SfmIdSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSelfMailersSfmId: t.procedure
    .input(z.object({ sfm_id: SfmIdSchema }))
    .output(SelfMailerDeletionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfMailers: t.procedure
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
        size: z.array(SelfMailerSizeSchema).exactOptional(),
        scheduled: z.boolean().exactOptional(),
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
          data: z
            .array(SelfMailerSchema)
            .meta({ description: 'list of self_mailers' })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfMailers: t.procedure
    .input(
      z.object({
        idempotency_key: z
          .string()
          .max(256)
          .meta({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] })
          .exactOptional(),
        body: SelfMailerEditableSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
