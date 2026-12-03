import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ClassificationSchema, LinksSchema, ResourceLinkSchema } from '../components'

const t = initTRPC.create()

export const classificationsRouter = t.router({
  getClassifications: t.procedure
    .input(
      z.object({
        'ids[]': z
          .array(z.uuid())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'page[number]': z.int().min(1).exactOptional(),
        'page[size]': z.int().min(1).max(100).exactOptional(),
        type: z
          .enum(['AlternateFeedType', 'Genre', 'Industry', 'Language', 'MediaRating'])
          .exactOptional(),
        q: z.string().exactOptional(),
        is_country: z.string().exactOptional(),
        sort: z.array(z.enum(['created_at', 'updated_at', 'value'])).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(ClassificationSchema).exactOptional(),
        links: LinksSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassificationsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(
      z.object({
        data: ClassificationSchema.exactOptional(),
        links: ResourceLinkSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
