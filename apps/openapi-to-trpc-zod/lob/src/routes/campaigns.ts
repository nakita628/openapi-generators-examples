import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CampaignSchema,
  CampaignWritableSchema,
  CmpIdSchema,
  CmpScheduleTypeSchema,
  CmpUseTypeSchema,
  ListSchema,
  MetadataSchema,
  ResourceDescriptionSchema,
} from '../components'

const t = initTRPC.create()

export const campaignsRouter = t.router({
  getCampaigns: t.procedure
    .input(
      z.object({
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        include: z.array(z.string()).exactOptional(),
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
      }),
    )
    .output(
      z.intersection(
        ListSchema,
        z.object({
          data: z.array(CampaignSchema).meta({ description: 'list of campaigns' }).exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaigns: t.procedure.input(CampaignWritableSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCampaignsCmpId: t.procedure.input(z.object({ cmp_id: CmpIdSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteCampaignsCmpId: t.procedure
    .input(z.object({ cmp_id: CmpIdSchema }))
    .output(
      z
        .object({
          id: CmpIdSchema.exactOptional(),
          deleted: z
            .boolean()
            .meta({ description: 'True if the resource has been successfully deleted.' })
            .exactOptional(),
        })
        .meta({
          description:
            "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCampaignsCmpId: t.procedure
    .input(
      z.object({
        cmp_id: CmpIdSchema,
        name: z.string().exactOptional(),
        description: ResourceDescriptionSchema.exactOptional(),
        schedule_type: CmpScheduleTypeSchema.exactOptional(),
        target_delivery_date: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
          })
          .exactOptional(),
        send_date: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.',
          })
          .exactOptional(),
        cancel_window_campaign_minutes: z
          .int()
          .meta({ description: 'A window, in minutes, within which the campaign can be canceled.' })
          .exactOptional(),
        metadata: MetadataSchema.exactOptional(),
        is_draft: z
          .boolean()
          .meta({
            description:
              'Whether or not the campaign is still a draft. Can either be excluded or `false`.',
          })
          .exactOptional(),
        use_type: CmpUseTypeSchema.exactOptional(),
        auto_cancel_if_ncoa: z
          .boolean()
          .meta({
            description:
              'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaignsCmpIdSend: t.procedure.input(z.object({ cmp_id: CmpIdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
