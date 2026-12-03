import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ResourceIdSchema, SelfLinkSchema, ServerTimestampSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).max(1000).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        filter: z.string().exactOptional(),
        q: z.string().exactOptional(),
        sort: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTags: t.procedure
    .input(TagSchema)
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagsTag: t.procedure
    .input(z.object({ tag: z.string().regex(/^[@~\-\.\w\s]+$/) }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsTag: t.procedure
    .input(z.object({ tag: z.string().regex(/^[@~\-\.\w\s]+$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTagsTag: t.procedure
    .input(
      z.object({
        tag: z.string().regex(/^[@~\-\.\w\s]+$/),
        _links: z
          .array(z.union([SelfLinkSchema]))
          .min(1)
          .meta({ description: 'The links related to resource.', readOnly: true })
          .exactOptional(),
        createdTime: ServerTimestampSchema.meta({
          description: "The tag's created time.",
        }).exactOptional(),
        id: ResourceIdSchema.meta({
          description: "The tag's identifier string.",
          readOnly: true,
        }).exactOptional(),
        name: z
          .string()
          .regex(/^[@~\-\.\w\s]+$/)
          .max(255)
          .meta({
            description: 'The tag is unique name, which is case-insensitive.',
            examples: ['New'],
          }),
        updatedTime: ServerTimestampSchema.meta({
          description: "The tag's updated time.",
        }).exactOptional(),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsTagCustomers: t.procedure
    .input(
      z.object({
        tag: z.string().regex(/^[@~\-\.\w\s]+$/),
        customerIds: z
          .array(z.string())
          .min(1)
          .max(1000)
          .meta({ description: 'The list of customer IDs.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsTagCustomers: t.procedure
    .input(
      z.object({
        tag: z.string().regex(/^[@~\-\.\w\s]+$/),
        customerIds: z
          .array(z.string())
          .min(1)
          .max(1000)
          .meta({ description: 'The list of customer IDs.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsTagCustomersCustomerId: t.procedure
    .input(
      z.object({
        tag: z.string().regex(/^[@~\-\.\w\s]+$/),
        customerId: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsTagCustomersCustomerId: t.procedure
    .input(
      z.object({
        tag: z.string().regex(/^[@~\-\.\w\s]+$/),
        customerId: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
