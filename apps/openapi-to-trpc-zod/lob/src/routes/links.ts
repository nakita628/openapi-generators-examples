import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CampaignIdSchema,
  LinkDeleteResponseSchema,
  LinkResponseSchema,
  LinkSingleSchema,
  LinksResponseSchema,
  MetadataSchema,
  RedirectLinkSchema,
} from '../components'

const t = initTRPC.create()

export const linksRouter = t.router({
  getLinksLinkId: t.procedure
    .input(z.object({ link_id: z.string() }))
    .output(LinkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLinksLinkId: t.procedure
    .input(z.object({ link_id: z.string() }))
    .output(LinkDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLinksLinkId: t.procedure
    .input(
      z.object({
        link_id: z.string(),
        title: z.string().meta({ description: 'The title of the URL.' }).exactOptional(),
        redirect_link: RedirectLinkSchema,
        metadata: MetadataSchema.exactOptional(),
      }),
    )
    .output(LinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLinks: t.procedure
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
        campaign_id: CampaignIdSchema.exactOptional(),
        domain_id: z
          .string()
          .regex(/^(dom)_[a-zA-Z0-9]+$/)
          .exactOptional(),
      }),
    )
    .output(LinksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLinks: t.procedure
    .input(LinkSingleSchema)
    .output(LinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
