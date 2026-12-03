import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CampaignIdSchema,
  DateFilterSchema,
  LetterDeletionSchema,
  LetterEditableSchema,
  LetterSchema,
  ListSchema,
  LtrIdSchema,
  MailTypeSchema,
  MetadataSchema,
  SendDateSchema,
  StatusSchema,
} from '../components'

const t = initTRPC.create()

export const lettersRouter = t.router({
  getLettersLtrId: t.procedure.input(z.object({ ltr_id: LtrIdSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteLettersLtrId: t.procedure
    .input(z.object({ ltr_id: LtrIdSchema }))
    .output(LetterDeletionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLetters: t.procedure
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
        campaign_id: CampaignIdSchema.exactOptional(),
        status: StatusSchema.exactOptional(),
        color: z.boolean().exactOptional(),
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
      }),
    )
    .output(
      z.intersection(
        ListSchema,
        z.object({
          data: z.array(LetterSchema).meta({ description: 'list of letters' }).exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLetters: t.procedure
    .input(
      z.object({
        idempotency_key: z
          .string()
          .max(256)
          .meta({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] })
          .exactOptional(),
        body: LetterEditableSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
