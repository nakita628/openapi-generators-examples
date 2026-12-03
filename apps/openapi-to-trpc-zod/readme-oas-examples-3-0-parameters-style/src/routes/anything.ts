import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const anythingRouter = t.router({
  getAnythingHeaders: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAnythingHeadersSimple: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAnythingHeadersSimple: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAnythingPathPrimitiveArrayObject: t.procedure
    .input(
      z.object({
        primitive: z.string(),
        array: z.array(z.string()),
        object: z.object({
          name: z.string().exactOptional(),
          description: z.string().exactOptional(),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingPathMatrixPrimitiveArrayObject: t.procedure
    .input(
      z.object({
        primitive: z.string(),
        array: z.array(z.string()),
        object: z.object({
          name: z.string().exactOptional(),
          description: z.string().exactOptional(),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingPathMatrixPrimitiveArrayObject: t.procedure
    .input(
      z.object({
        primitive: z.string(),
        array: z.array(z.string()),
        object: z.object({
          name: z.string().exactOptional(),
          description: z.string().exactOptional(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingPathLabelPrimitiveArrayObject: t.procedure
    .input(
      z.object({
        primitive: z.string(),
        array: z.array(z.string()),
        object: z.object({
          name: z.string().exactOptional(),
          description: z.string().exactOptional(),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingPathLabelPrimitiveArrayObject: t.procedure
    .input(
      z.object({
        primitive: z.string(),
        array: z.array(z.string()),
        object: z.object({
          name: z.string().exactOptional(),
          description: z.string().exactOptional(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingPathSimplePrimitiveArrayObject: t.procedure
    .input(
      z.object({
        primitive: z.string(),
        array: z.array(z.string()),
        object: z.object({
          name: z.string().exactOptional(),
          description: z.string().exactOptional(),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingPathSimplePrimitiveArrayObject: t.procedure
    .input(
      z.object({
        primitive: z.string(),
        array: z.array(z.string()),
        object: z.object({
          name: z.string().exactOptional(),
          description: z.string().exactOptional(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingQuery: t.procedure
    .input(
      z.object({
        primitive: z.string().exactOptional(),
        array: z.array(z.string()).exactOptional(),
        object: z
          .object({ name: z.string().exactOptional(), description: z.string().exactOptional() })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingQueryForm: t.procedure
    .input(
      z.object({
        primitive: z.string().exactOptional(),
        array: z.array(z.string()).exactOptional(),
        object: z
          .object({ name: z.string().exactOptional(), description: z.string().exactOptional() })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingQueryForm: t.procedure
    .input(
      z.object({
        primitive: z.string().exactOptional(),
        array: z.array(z.string()).exactOptional(),
        object: z
          .object({ name: z.string().exactOptional(), description: z.string().exactOptional() })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingQuerySpaceDelimited: t.procedure
    .input(
      z.object({
        array: z.array(z.string()).exactOptional(),
        object: z
          .object({ name: z.string().exactOptional(), description: z.string().exactOptional() })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingQueryPipeDelimited: t.procedure
    .input(
      z.object({
        array: z.array(z.string()).exactOptional(),
        object: z
          .object({ name: z.string().exactOptional(), description: z.string().exactOptional() })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingQueryDeepObject: t.procedure
    .input(
      z.object({
        object: z
          .object({ name: z.string().exactOptional(), description: z.string().exactOptional() })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingFormData: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAnythingFormDataForm: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAnythingFormDataForm: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAnythingFormDataSpaceDelimited: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAnythingFormDataPipeDelimited: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAnythingFormDataDeepObject: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
