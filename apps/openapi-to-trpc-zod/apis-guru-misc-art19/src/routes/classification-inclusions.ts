import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ClassificationInclusionSchema, LinksSchema, ResourceLinkSchema } from '../components'

const t = initTRPC.create()

export const classificationInclusionsRouter = t.router({
  getClassificationInclusions: t.procedure
    .input(
      z.object({
        'ids[]': z
          .array(z.uuid())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'page[number]': z.int().min(1).exactOptional(),
        'page[size]': z.int().min(1).max(100).exactOptional(),
        classification_id: z.uuid().exactOptional(),
        classification_type: z
          .enum(['AlternateFeedType', 'Genre', 'Industry', 'Language', 'MediaRating'])
          .exactOptional(),
        classified_id: z.uuid().exactOptional(),
        classified_type: z.enum(['Series', 'Season', 'Episode']).exactOptional(),
        q: z.string().exactOptional(),
        sort: z.array(z.enum(['classification_value', 'created_at', 'position'])).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(ClassificationInclusionSchema).exactOptional(),
        links: LinksSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassificationInclusionsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(
      z.object({
        data: ClassificationInclusionSchema.exactOptional(),
        links: ResourceLinkSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
