import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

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
      v.object({
        primitive: v.string(),
        array: v.array(v.string()),
        object: v.partial(v.object({ name: v.string(), description: v.string() })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingPathMatrixPrimitiveArrayObject: t.procedure
    .input(
      v.object({
        primitive: v.string(),
        array: v.array(v.string()),
        object: v.partial(v.object({ name: v.string(), description: v.string() })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingPathMatrixPrimitiveArrayObject: t.procedure
    .input(
      v.object({
        primitive: v.string(),
        array: v.array(v.string()),
        object: v.partial(v.object({ name: v.string(), description: v.string() })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingPathLabelPrimitiveArrayObject: t.procedure
    .input(
      v.object({
        primitive: v.string(),
        array: v.array(v.string()),
        object: v.partial(v.object({ name: v.string(), description: v.string() })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingPathLabelPrimitiveArrayObject: t.procedure
    .input(
      v.object({
        primitive: v.string(),
        array: v.array(v.string()),
        object: v.partial(v.object({ name: v.string(), description: v.string() })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingPathSimplePrimitiveArrayObject: t.procedure
    .input(
      v.object({
        primitive: v.string(),
        array: v.array(v.string()),
        object: v.partial(v.object({ name: v.string(), description: v.string() })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingPathSimplePrimitiveArrayObject: t.procedure
    .input(
      v.object({
        primitive: v.string(),
        array: v.array(v.string()),
        object: v.partial(v.object({ name: v.string(), description: v.string() })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingQuery: t.procedure
    .input(
      v.partial(
        v.object({
          primitive: v.string(),
          array: v.array(v.string()),
          object: v.partial(v.object({ name: v.string(), description: v.string() })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingQueryForm: t.procedure
    .input(
      v.partial(
        v.object({
          primitive: v.string(),
          array: v.array(v.string()),
          object: v.partial(v.object({ name: v.string(), description: v.string() })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingQueryForm: t.procedure
    .input(
      v.partial(
        v.object({
          primitive: v.string(),
          array: v.array(v.string()),
          object: v.partial(v.object({ name: v.string(), description: v.string() })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingQuerySpaceDelimited: t.procedure
    .input(
      v.partial(
        v.object({
          array: v.array(v.string()),
          object: v.partial(v.object({ name: v.string(), description: v.string() })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingQueryPipeDelimited: t.procedure
    .input(
      v.partial(
        v.object({
          array: v.array(v.string()),
          object: v.partial(v.object({ name: v.string(), description: v.string() })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingQueryDeepObject: t.procedure
    .input(
      v.partial(
        v.object({ object: v.partial(v.object({ name: v.string(), description: v.string() })) }),
      ),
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
