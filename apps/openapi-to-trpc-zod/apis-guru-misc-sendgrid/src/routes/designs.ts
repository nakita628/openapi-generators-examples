import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        page_size: z.int().min(0).default(100).exactOptional(),
        page_token: z.string().exactOptional(),
        summary: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(
      z.object({
        _metadata: MetadataSchema.exactOptional(),
        result: z.array(DesignOutputSummarySchema).exactOptional(),
      }),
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
      z.object({
        page_size: z.int().min(0).default(100).exactOptional(),
        page_token: z.string().exactOptional(),
        summary: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(
      z.object({
        _metadata: MetadataSchema.exactOptional(),
        result: z.array(DesignOutputSummarySchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDesignsPreBuiltsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(DesignOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDesignsPreBuiltsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        editor: z
          .enum(['code', 'design'])
          .meta({ description: 'The editor used in the UI.' })
          .exactOptional(),
        name: z
          .string()
          .default('Duplicate: <original design name>')
          .meta({ description: 'The name of the new design.' })
          .exactOptional(),
      }),
    )
    .output(DesignOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDesignsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(DesignOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDesignsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        editor: z
          .enum(['code', 'design'])
          .meta({ description: 'The editor used in the UI.' })
          .exactOptional(),
        name: z
          .string()
          .default('Duplicate: <original design name>')
          .meta({ description: 'The name of the new design.' })
          .exactOptional(),
      }),
    )
    .output(DesignOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDesignsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDesignsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        categories: z
          .array(z.string().max(255))
          .max(10)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The list of categories applied to the design' })
          .exactOptional(),
        generate_plain_content: z
          .boolean()
          .default(true)
          .meta({
            description:
              'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
          })
          .exactOptional(),
        html_content: z
          .string()
          .max(1048576)
          .meta({ description: 'The HTML content of the Design.' })
          .exactOptional(),
        name: z
          .string()
          .max(100)
          .default('My Design')
          .meta({ description: 'Name of the Design.' })
          .exactOptional(),
        plain_content: z
          .string()
          .max(1048576)
          .default('<generated from html_content if left empty>')
          .meta({ description: 'Plain text content of the Design.' })
          .exactOptional(),
        subject: z
          .string()
          .max(5000)
          .meta({ description: 'Subject of the Design.' })
          .exactOptional(),
      }),
    )
    .output(DesignOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
