import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  getSelfMailersSfmId: t.procedure.input(v.object({ sfm_id: SfmIdSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSelfMailersSfmId: t.procedure
    .input(v.object({ sfm_id: SfmIdSchema }))
    .output(SelfMailerDeletionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfMailers: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.metadata({ examples: [10] }),
        ),
        'before/after': v.optional(
          v.intersect([
            v.partial(
              v.object({
                before: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  ),
                ),
                after: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  ),
                ),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        include: v.optional(v.array(v.string())),
        date_created: v.optional(DateFilterSchema),
        metadata: v.optional(MetadataSchema),
        size: v.optional(v.array(SelfMailerSizeSchema)),
        scheduled: v.optional(v.boolean()),
        send_date: v.optional(SendDateSchema),
        mail_type: v.optional(MailTypeSchema),
        sort_by: v.optional(
          v.intersect([
            v.partial(
              v.object({
                date_created: v.picklist(['asc', 'desc']),
                send_date: v.picklist(['asc', 'desc']),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        campaign_id: v.optional(CampaignIdSchema),
        status: v.optional(StatusSchema),
      }),
    )
    .output(
      v.intersect([
        ListSchema,
        v.partial(
          v.object({
            data: v.pipe(v.array(SelfMailerSchema), v.description('list of self_mailers')),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfMailers: t.procedure
    .input(
      v.object({
        idempotency_key: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.metadata({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
          ),
        ),
        body: SelfMailerEditableSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
