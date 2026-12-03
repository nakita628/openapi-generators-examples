import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ResourceIdSchema, SelfLinkSchema, ServerTimestampSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
          filter: v.string(),
          q: v.string(),
          sort: v.array(v.string()),
        }),
      ),
    )
    .output(v.array(TagSchema))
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
    .input(v.object({ tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)) }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsTag: t.procedure
    .input(v.object({ tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTagsTag: t.procedure
    .input(
      v.object({
        tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)),
        _links: v.optional(
          v.pipe(
            v.pipe(v.array(v.union([SelfLinkSchema])), v.minLength(1)),
            v.description('The links related to resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        createdTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description("The tag's created time.")),
        ),
        id: v.optional(
          v.pipe(
            ResourceIdSchema,
            v.description("The tag's identifier string."),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/), v.maxCodePoints(255)),
          v.description('The tag is unique name, which is case-insensitive.'),
          v.metadata({ examples: ['New'] }),
        ),
        updatedTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description("The tag's updated time.")),
        ),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsTagCustomers: t.procedure
    .input(
      v.object({
        tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)),
        customerIds: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(1000)),
          v.description('The list of customer IDs.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsTagCustomers: t.procedure
    .input(
      v.object({
        tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)),
        customerIds: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(1000)),
          v.description('The list of customer IDs.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsTagCustomersCustomerId: t.procedure
    .input(
      v.object({
        tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)),
        customerId: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsTagCustomersCustomerId: t.procedure
    .input(
      v.object({
        tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)),
        customerId: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
