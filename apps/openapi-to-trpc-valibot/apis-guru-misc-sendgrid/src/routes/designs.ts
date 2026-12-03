import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DesignInputSchema,
  DesignOutputSchema,
  DesignOutputSummarySchema,
  MetadataSchema,
} from '../components'

const t = initTRPC.create()

export const designsRouter = t.router({
  getDesigns: t.procedure
    .input(
      v.object({
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 100),
        page_token: v.optional(v.string()),
        summary: v.optional(v.boolean(), true),
      }),
    )
    .output(
      v.partial(
        v.object({ _metadata: MetadataSchema, result: v.array(DesignOutputSummarySchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDesigns: t.procedure
    .input(DesignInputSchema)
    .output(DesignOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDesignsPreBuilts: t.procedure
    .input(
      v.object({
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 100),
        page_token: v.optional(v.string()),
        summary: v.optional(v.boolean(), true),
      }),
    )
    .output(
      v.partial(
        v.object({ _metadata: MetadataSchema, result: v.array(DesignOutputSummarySchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDesignsPreBuiltsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(DesignOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDesignsPreBuiltsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        editor: v.optional(
          v.pipe(v.picklist(['code', 'design']), v.description('The editor used in the UI.')),
        ),
        name: v.pipe(
          v.optional(v.string(), 'Duplicate: <original design name>'),
          v.description('The name of the new design.'),
        ),
      }),
    )
    .output(DesignOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDesignsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(DesignOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDesignsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        editor: v.optional(
          v.pipe(v.picklist(['code', 'design']), v.description('The editor used in the UI.')),
        ),
        name: v.pipe(
          v.optional(v.string(), 'Duplicate: <original design name>'),
          v.description('The name of the new design.'),
        ),
      }),
    )
    .output(DesignOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDesignsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDesignsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        categories: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.pipe(v.string(), v.maxCodePoints(255))),
              v.maxLength(10),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The list of categories applied to the design'),
          ),
        ),
        generate_plain_content: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
          ),
        ),
        html_content: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1048576)),
            v.description('The HTML content of the Design.'),
          ),
        ),
        name: v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(100)), 'My Design'),
          v.description('Name of the Design.'),
        ),
        plain_content: v.pipe(
          v.optional(
            v.pipe(v.string(), v.maxCodePoints(1048576)),
            '<generated from html_content if left empty>',
          ),
          v.description('Plain text content of the Design.'),
        ),
        subject: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(5000)),
            v.description('Subject of the Design.'),
          ),
        ),
      }),
    )
    .output(DesignOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
